import { Core } from '@strapi/strapi';
import { UID_CATEGORY } from '../utils/constants';

export default ({ strapi }: { strapi: Core.Strapi }) => ({
  async checkAvailability(slug: string, documentId?: string) {
    const params: any = {
      filters: { slug },
    };

    if (documentId) {
      params.filters.documentId = { $ne: documentId };
    }

    const entities = await strapi.documents(UID_CATEGORY as any).findMany(params);

    return !entities.length;
  },
});
