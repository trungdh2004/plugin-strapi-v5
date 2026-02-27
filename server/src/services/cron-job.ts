import type { Core } from '@strapi/strapi';
import nodeSchedule from 'node-schedule';
import { createCronJobCallback } from '../cron/cronJob';
import { UID_CRON_JOB } from '../utils/constants';

const cronJobService = ({ strapi }: { strapi: Core.Strapi }) => ({
  async getAll() {
    return strapi.documents(UID_CRON_JOB as any).findMany({});
  },

  async getOne(documentId: string) {
    return strapi.documents(UID_CRON_JOB as any).findOne({ documentId });
  },

  async getActive() {
    return strapi.documents(UID_CRON_JOB as any).findMany({
      filters: {
        isActive: true,
      },
    });
  },

  async create(data: any) {
    return strapi.documents(UID_CRON_JOB as any).create({ data });
  },

  async update(documentId: string, data: any) {
    return strapi.documents(UID_CRON_JOB as any).update({
      documentId,
      data,
    });
  },

  async delete(documentId: string) {
    return strapi.documents(UID_CRON_JOB as any).delete({ documentId });
  },

  async runManually(ids: string[]) {
    const cronJobs = await strapi.documents(UID_CRON_JOB as any).findMany({
      filters: {
        documentId: { $in: ids },
      },
    });

    return Promise.all(
      cronJobs.map(async (cronJob: any) => {
        if (cronJob.isActive) {
          // If active, invoke the already-scheduled job immediately
          return nodeSchedule.scheduledJobs[cronJob.name]?.invoke();
        } else {
          // If not active, create a one-time schedule
          cronJob.iterationsLimit = 1;
          cronJob.iterationsCount = 0;
          const cronJobCallback = await createCronJobCallback(cronJob, strapi);
          const job = nodeSchedule.scheduleJob(
            cronJob.name,
            {
              start: cronJob.startDate,
              end: cronJob.endDate,
              rule: '*/1 * * * * *',
            },
            cronJobCallback
          );

          await strapi.documents(UID_CRON_JOB as any).update({
            documentId: cronJob.documentId,
            data: {
              status: 'Running',
              lastRun: new Date(),
            } as any,
          });

          return job;
        }
      })
    );
  },
});

export default cronJobService;
