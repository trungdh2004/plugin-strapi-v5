import type { Core } from '@strapi/strapi';
import { errors } from '@strapi/utils';

const { ValidationError } = errors;

const featureController = ({ strapi }: { strapi: Core.Strapi }) => ({
  async index(ctx: any) {
    ctx.body = await strapi.plugin('group-per').service('featureService').getWelcomeMessage();
  },

  async createFeature(ctx: any) {
    if (!ctx.request.body || Object.keys(ctx.request.body).length === 0) {
      throw new ValidationError('Request body cannot be empty');
    }

    const val = await strapi
      .plugin('group-per')
      .service('featureService')
      .createFeature(ctx.request.body);
    return val;
  },

  async findOneFeature(ctx: any) {
    const { documentId } = ctx.params;
    if (!documentId) {
      throw new ValidationError('Feature documentId is required');
    }
    const feature = await strapi
      .plugin('group-per')
      .service('featureService')
      .findOneFeature(documentId);
    return feature;
  },

  async updateFeature(ctx: any) {
    const { documentId } = ctx.params;
    if (!documentId) {
      throw new ValidationError('Feature documentId is required');
    }
    if (!ctx.request.body || Object.keys(ctx.request.body).length === 0) {
      throw new ValidationError('Request body cannot be empty');
    }
    const val = await strapi
      .plugin('group-per')
      .service('featureService')
      .updateFeature({
        documentId,
        ...ctx.request.body,
      });
    return val;
  },

  async deleteFeature(ctx: any) {
    const { documentId } = ctx.params;
    if (!documentId) {
      throw new ValidationError('Feature documentId is required');
    }
    const deletedFeature = await strapi
      .plugin('group-per')
      .service('featureService')
      .deleteFeature(documentId);
    return deletedFeature;
  },

  async listFeatures(ctx: any) {
    const features = await strapi
      .plugin('group-per')
      .service('featureService')
      .findFeature(ctx.query);
    return features;
  },

  async activeFeature(ctx: any) {
    const { documentId } = ctx.params;
    const { isActive } = ctx.request.body;
    if (!documentId) {
      throw new ValidationError('Feature documentId is required');
    }
    const activeFeature = await strapi
      .plugin('group-per')
      .service('featureService')
      .activeFeature(documentId, isActive);
    return activeFeature;
  },
});

export default featureController;
