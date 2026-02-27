// @ts-nocheck
import Redlock from 'redlock';
import Redis from 'ioredis';

const GLOBAL_KEY = '__redlock_singleton__';

function getRedisClient(): Redis {
  if ((global as any)[GLOBAL_KEY]?.redis) return (global as any)[GLOBAL_KEY].redis;

  const host = process.env.REDIS_HOST || '127.0.0.1';
  const port = parseInt(process.env.REDIS_PORT || '6379', 10);
  const password = process.env.REDIS_PASSWORD;

  const client = new Redis({
    host,
    port,
    ...(password ? { password } : {}),
    maxRetriesPerRequest: null,
    enableReadyCheck: false,
    lazyConnect: false,
    retryStrategy(times: number) {
      const delays = [1000, 1000, 2000, 3000, 5000, 8000, 13000, 21000];
      return Math.min(delays[Math.min(times, delays.length - 1)], 60000);
    },
  });

  client.on('error', (err: Error) => {
    console.error('[Redlock-Redis] Connection error:', err.message);
  });

  if (!(global as any)[GLOBAL_KEY]) (global as any)[GLOBAL_KEY] = {};
  (global as any)[GLOBAL_KEY].redis = client;
  return client;
}

function getRedlock(): Redlock {
  if ((global as any)[GLOBAL_KEY]?.redlock) return (global as any)[GLOBAL_KEY].redlock;

  const client = getRedisClient();
  const RedlockClass = (Redlock as any).default || Redlock;

  const redlock = new RedlockClass([client], {
    driftFactor: 0.01,
    retryCount: 0,
    retryDelay: 200,
    retryJitter: 200,
    automaticExtensionThreshold: 500,
  });

  redlock.on('error', () => {
    // Intentionally silent – lock contention is normal in multi-pod.
  });

  if (!(global as any)[GLOBAL_KEY]) (global as any)[GLOBAL_KEY] = {};
  (global as any)[GLOBAL_KEY].redlock = redlock;
  return redlock;
}

interface LockOptions {
  ttlMs?: number;
  retryCount?: number;
  retryDelay?: number;
}

/**
 * withDistributedLock – Ensures only ONE pod runs a job at any given time.
 */
export async function withDistributedLock(
  strapi: any,
  lockKey: string,
  fn: () => Promise<any>,
  options: LockOptions = {}
) {
  const logger = strapi?.log || console;

  const envPrefix = process.env.APP_ENV || process.env.NODE_ENV || 'dev';
  const fullKey = `${envPrefix}:lock:${lockKey}`;

  const ttl = options.ttlMs || 5 * 60 * 1000;
  const redlock = getRedlock();

  const settings: Record<string, any> = {};
  if (options.retryCount !== undefined) settings.retryCount = options.retryCount;
  if (options.retryDelay !== undefined) settings.retryDelay = options.retryDelay;

  const ExecutionError =
    (Redlock as any).ExecutionError ||
    ((Redlock as any).default && (Redlock as any).default.ExecutionError);

  try {
    const startTime = Date.now();

    const result = await redlock.using([fullKey], ttl, settings, async (signal: any) => {
      logger.info(`[CRON-LOCK] Acquired lock "${fullKey}" (TTL=${ttl}ms)`);

      const output = await fn();

      if (signal.aborted) {
        throw signal.error || new Error(`Lock "${fullKey}" lost during execution`);
      }

      return output;
    });

    const duration = Date.now() - startTime;
    logger.info(`[CRON-LOCK] Job "${fullKey}" completed in ${duration}ms`);

    if (duration > ttl * 0.8) {
      logger.warn(
        `[CRON-LOCK] Job "${fullKey}" took ${duration}ms (${Math.round((duration / ttl) * 100)}% of TTL). Consider increasing TTL.`
      );
    }

    return result;
  } catch (error: any) {
    if (
      (ExecutionError && error instanceof ExecutionError) ||
      error?.constructor?.name === 'ExecutionError'
    ) {
      logger.info(`[CRON-LOCK] Skip "${fullKey}" – lock held by another instance`);
      return;
    }

    logger.error(`[CRON-LOCK] Error executing job "${fullKey}":`, error.message || error);
    throw error;
  }
}
