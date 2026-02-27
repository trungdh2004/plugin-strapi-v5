import nodeSchedule from 'node-schedule';
import { createCronJobCallback } from './cronJob';

const cronEngine = {
  async init() {
    const cronJobs = await strapi.plugin('cron').service('cron-job').getActive();
    console.log(`[CRON] Initializing cron engine with ${cronJobs.length} active jobs`);

    for (const cronJob of cronJobs) {
      await this.scheduleJob(cronJob);
    }
  },

  async scheduleJob(cronJob: any) {
    const cronJobCallback = await createCronJobCallback(cronJob, strapi);
    nodeSchedule.scheduleJob(
      cronJob.name,
      {
        start: cronJob.startDate,
        end: cronJob.endDate,
        rule: cronJob.schedule,
      },
      cronJobCallback
    );
  },

  updateJob(cronJob: any) {
    const job = nodeSchedule.scheduledJobs[cronJob.name];
    const isNotActive = !cronJob.isActive;
    if (job) job.cancel();
    if (isNotActive) return;
    this.scheduleJob(cronJob);
  },

  deleteJob(cronJob: any) {
    const job = nodeSchedule.scheduledJobs[cronJob.name];
    if (job) job.cancel();
  },
};

export default cronEngine;
