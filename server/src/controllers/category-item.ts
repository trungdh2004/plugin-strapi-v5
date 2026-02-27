import { Core } from '@strapi/strapi';
import { factories } from '@strapi/strapi';

import { UID_CATEGORY_ITEM } from '../utils/constants';

export default factories.createCoreController(
  UID_CATEGORY_ITEM as any,
  ({ strapi }: { strapi: Core.Strapi }) => ({
    async search(ctx) {
      const { query } = ctx;
      ctx.body = await (strapi as any).plugin('category').service('category-item').search(query);
    },
  })
);
