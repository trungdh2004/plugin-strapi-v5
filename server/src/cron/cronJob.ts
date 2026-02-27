import nodeSchedule from 'node-schedule';
import { getDefaultModuleExport } from '../utils/extensions';
// import { withDistributedLock } from '../utils/distributed-lock';

const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

/**
 * Get the cron job script:
 * - If executeScriptFromFile = true → require JS file
 * - Otherwise → build AsyncFunction from the script string stored in DB
 */
const getCronJobScript = async (cronJob: any) => {
  return cronJob.executeScriptFromFile
    ? await getDefaultModuleExport(cronJob.pathToScript)
    : new AsyncFunction(cronJob.script);
};

/**
 * Wrap console.log/warn/error to:
 * - still print to console
 * - also collect output into a string array for latestExecutionLog
 */
const executeAndCaptureStdOutput = async (callback: () => Promise<void>): Promise<string[]> => {
  const stdOutputData: string[] = [];

  const consoleLogFn = console.log;
  const consoleWarnFn = console.warn;
  const consoleErrorFn = console.error;

  const push = (level: string, args: any[]) => {
    const msg = args.map(String).join(' ');
    stdOutputData.push(`[${level}] ${msg}`);
  };

  console.log = (...args: any[]) => {
    push('log', args);
    consoleLogFn.apply(console, args);
  };
  console.warn = (...args: any[]) => {
    push('warn', args);
    consoleWarnFn.apply(console, args);
  };
  console.error = (...args: any[]) => {
    push('error', args);
    consoleErrorFn.apply(console, args);
  };

  try {
    await callback();
  } finally {
    console.log = consoleLogFn;
    console.warn = consoleWarnFn;
    console.error = consoleErrorFn;
  }

  return stdOutputData;
};

function updateCronJobIterationsCount(documentId: string, iterationsCount: number, strapi: any) {
  strapi.plugin('cron').service('cron-job').update(documentId, { iterationsCount });
}

function updateLatestExecutionLog(documentId: string, latestExecutionLog: string[], strapi: any) {
  strapi.plugin('cron').service('cron-job').update(documentId, {
    latestExecutionLog,
    lastRun: new Date(),
    status: 'Running',
  });
}

/**
 * Create callback for node-schedule
 * - Distributed lock is attached here
 */
export const createCronJobCallback = async (cronJob: any, strapi: any) => {
  let { iterationsLimit, iterationsCount } = cronJob;

  const hasLimitedIterations = typeof iterationsLimit === 'number' && iterationsLimit > -1;

  const script = await getCronJobScript(cronJob);

  // DB-configurable lock settings
  const useLock = cronJob.useDistributedLock !== false; // default true
  const lockTtlSeconds = cronJob.lockTtlSeconds || 300;
  const lockKey = `cron:${cronJob.name || cronJob.documentId}`;

  // Actual runner
  const runJobOnce = async () => {
    const logger = strapi?.log || console;

    try {
      const stdOutputData = await executeAndCaptureStdOutput(async () => {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(now);

        logger.info?.(`[CRON] Running job "${cronJob.name}" at ${formatted}`);
        await script({ strapi, cronJob });
      });

      updateLatestExecutionLog(cronJob.documentId, stdOutputData, strapi);

      if (hasLimitedIterations) {
        updateCronJobIterationsCount(cronJob.documentId, ++iterationsCount, strapi);
      }
    } catch (error: any) {
      logger.error?.(`[CRON] Error in job "${cronJob.name}"`, error);

      strapi.plugin('cron').service('cron-job').update(cronJob.documentId, {
        status: 'Error',
      });

      throw error;
    }
  };

  // Callback invoked by node-schedule
  return function () {
    const logger = strapi?.log || console;

    // Check iteration limit – cancel if reached
    if (hasLimitedIterations && iterationsCount >= iterationsLimit) {
      const job = nodeSchedule.scheduledJobs[cronJob.name];
      if (job) job.cancel();

      strapi.plugin('cron').service('cron-job').update(cronJob.documentId, {
        status: 'Completed',
      });

      logger.info?.(
        `[CRON] Job "${cronJob.name}" reached iterationsLimit = ${iterationsLimit}, stopping schedule.`
      );
      return;
    }

    // If lock enabled → use Redis distributed lock
    // if (useLock) {
    //   withDistributedLock(strapi, lockKey, runJobOnce, {
    //     ttlMs: lockTtlSeconds * 1000,
    //   }).catch((err: any) => {
    //     logger.error?.(`[CRON-LOCK] Error acquiring/executing lock for job "${cronJob.name}"`, err);
    //   });
    //   return;
    // }

    // Run directly (no distributed lock)
    runJobOnce();
  };
};
