import type { Core } from '@strapi/strapi';
import cronEngine from '../cron';

const cronJobController = ({ strapi }: { strapi: Core.Strapi }) => ({
  async getAll(ctx: any) {
    try {
      ctx.body = await strapi.plugin('cron').service('cron-job').getAll();
    } catch (e: any) {
      ctx.throw(500, e);
    }
  },

  async getOne(ctx: any) {
    const { id } = ctx.params;
    try {
      ctx.body = await strapi.plugin('cron').service('cron-job').getOne(id);
    } catch (e: any) {
      ctx.throw(500, e);
    }
  },

  async create(ctx: any) {
    const { body } = ctx.request;
    const { errors } = strapi.plugin('cron').service('validation').validateCronJobData(body);

    if (errors) {
      return ctx.badRequest('ValidationError', { errors });
    }

    try {
      ctx.body = await strapi.plugin('cron').service('cron-job').create(body);
    } catch (e: any) {
      ctx.throw(500, e);
    }
  },

  async update(ctx: any) {
    const { id } = ctx.params;
    const { body } = ctx.request;
    const { errors } = strapi.plugin('cron').service('validation').validateCronJobData(body);

    if (errors) {
      return ctx.badRequest('ValidationError', { errors });
    }

    try {
      ctx.body = await strapi.plugin('cron').service('cron-job').update(id, body);
    } catch (e: any) {
      ctx.throw(500, e);
    }
  },

  async activate(ctx: any) {
    const { id } = ctx.params;
    try {
      const cronJob = await strapi.plugin('cron').service('cron-job').update(id, {
        isActive: true,
        status: 'Running',
      });

      cronEngine.updateJob(cronJob);
      ctx.body = cronJob;
    } catch (e: any) {
      ctx.throw(500, e);
    }
  },

  async deactivate(ctx: any) {
    const { id } = ctx.params;
    try {
      const cronJob = await strapi.plugin('cron').service('cron-job').update(id, {
        isActive: false,
        iterationsCount: 0,
        status: 'Completed',
      });

      cronEngine.updateJob(cronJob);
      ctx.body = cronJob;
    } catch (e: any) {
      ctx.throw(500, e);
    }
  },

  async delete(ctx: any) {
    const { id } = ctx.params;
    try {
      ctx.body = await strapi.plugin('cron').service('cron-job').delete(id);
    } catch (e: any) {
      ctx.throw(500, e);
    }
  },

  async runManually(ctx: any) {
    try {
      ctx.body = await strapi.plugin('cron').service('cron-job').runManually(ctx.request.body.ids);
    } catch (e: any) {
      ctx.throw(500, e);
    }
  },
});

export default cronJobController;
