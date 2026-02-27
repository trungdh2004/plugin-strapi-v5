import type { Core } from '@strapi/strapi';

const rawQueryController = ({ strapi }: { strapi: Core.Strapi }) => ({
  async execute(ctx: any) {
    const { code: query, bindings } = ctx.request.body || {};

    if (!query) {
      ctx.status = 400;
      ctx.body = { ok: false, message: 'Missing SQL query' };
      return;
    }

    try {
      const result = await strapi.db.connection.raw(query, bindings || []);

      ctx.body = {
        ok: true,
        response: {
          query,
          result: result[0],
        },
      };
    } catch (err: any) {
      ctx.body = {
        ok: false,
        response: {
          query,
          error: err.message,
        },
      };
    }
  },
});

export default rawQueryController;
