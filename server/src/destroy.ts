import type { Core } from '@strapi/strapi';
import nodeSchedule from 'node-schedule';

const destroy = async ({ strapi }: { strapi: Core.Strapi }) => {
  // Cancel all scheduled jobs on shutdown
  const jobs = nodeSchedule.scheduledJobs;
  for (const name of Object.keys(jobs)) {
    jobs[name].cancel();
  }
};

export default destroy;
