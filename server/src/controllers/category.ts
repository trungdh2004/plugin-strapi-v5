import { Core } from '@strapi/strapi';
import { factories } from '@strapi/strapi';
import isObject from 'lodash/isObject';
import { errors } from '@strapi/utils';

const { ValidationError } = errors;

import { UID_CATEGORY } from '../utils/constants';
import {
  getNestedParams,
  getService,
  hasParentPopulation,
  parseBody,
  serializeNestedMenu,
} from '../utils';

export default factories.createCoreController(
  UID_CATEGORY as any,
  ({ strapi }: { strapi: Core.Strapi }) => ({
    async config(ctx) {
      const service = getService('plugin');
      const config = await service.getConfig();
      const schema = await service.getSchema();

      ctx.send({
        config,
        schema,
      });
    },

    async find(ctx) {
      const { query } = ctx;

      // In Strapi v5, count is separate or done via document service findMany
      const entitiesCount = await strapi.documents(UID_CATEGORY as any).count(query);

      const isNested = Object.keys(query).includes('nested');
      const params = isNested ? getNestedParams(query) : query;
      const keepParentData = hasParentPopulation(query);

      const results = await strapi.documents(UID_CATEGORY as any).findMany(params);
      const sanitizedResults = await this.sanitizeOutput(results, ctx);

      // transformResponse in v5 core controller is usually available
      const transformedResults = (this as any).transformResponse(sanitizedResults, {
        pagination: {
          total: entitiesCount,
        },
      });

      // Maybe return results in a nested format.
      if (isNested) {
        return serializeNestedMenu(transformedResults, keepParentData);
      }

      return transformedResults;
    },

    async findOne(ctx) {
      const { id } = ctx.params;
      const { query } = ctx;

      const isNested = Object.keys(query).includes('nested');
      const params = isNested ? getNestedParams(query) : query;
      const keepParentData = hasParentPopulation(query);

      const entity = await strapi.documents(UID_CATEGORY as any).findOne({
        documentId: id,
        ...params,
      });

      if (!entity) {
        return ctx.notFound();
      }

      const sanitizedEntity = await this.sanitizeOutput(entity, ctx);
      const transformedEntity = (this as any).transformResponse(sanitizedEntity);

      // Maybe return results in a nested format.
      if (isNested) {
        return serializeNestedMenu(transformedEntity, keepParentData);
      }

      return transformedEntity;
    },

    async create(ctx) {
      const { query } = ctx.request;
      const { data, files } = parseBody(ctx);

      if (!isObject(data)) {
        throw new ValidationError('Missing "data" payload in the request body');
      }

      const body = data as any;

      // Validate slug availability.
      const isAvailable = await getService('uid').checkAvailability(body.slug);

      if (!isAvailable) {
        const errorMessage = `The slug ${body.slug} is already taken`;
        return ctx.badRequest(errorMessage, {
          slug: {
            id: 'categories.error.slug.taken',
            defaultMessage: errorMessage,
            values: { slug: body.slug },
          },
        });
      }

      // Set vars related to nesting data.
      const isNested = Object.keys(query).includes('nested');
      const params = isNested ? getNestedParams(query) : query;
      const keepParentData = hasParentPopulation(query);

      // Create new menu.
      const sanitizedInputData = await this.sanitizeInput(data, ctx);
      const entity = await getService('category').create({
        ...params,
        data: sanitizedInputData,
        files,
      });

      const sanitizedEntity = await this.sanitizeOutput(entity, ctx);
      const transformedEntity = (this as any).transformResponse(sanitizedEntity);

      // Maybe return results in a nested format.
      if (isNested) {
        return serializeNestedMenu(transformedEntity, keepParentData);
      }

      return transformedEntity;
    },

    async update(ctx) {
      const { id } = ctx.params;
      const { query } = ctx.request;
      const { data, files } = parseBody(ctx);

      if (!isObject(data)) {
        throw new ValidationError('Missing "data" payload in the request body');
      }

      const body = data as any;

      // Validate slug availability.
      const isAvailable = await getService('uid').checkAvailability(body.slug, id);

      if (!isAvailable) {
        const errorMessage = `The slug ${body.slug} is already taken`;
        return ctx.badRequest(errorMessage, {
          slug: {
            id: 'category.error.slug.taken',
            defaultMessage: errorMessage,
            values: { slug: body.slug },
          },
        });
      }

      // Set vars related to nesting data.
      const isNested = Object.keys(query).includes('nested');
      const params = isNested ? getNestedParams(query) : query;
      const keepParentData = hasParentPopulation(query);

      // Update menu.
      const sanitizedInputData = await this.sanitizeInput(data, ctx);
      const entity = await getService('category').update(id, {
        ...params,
        data: sanitizedInputData,
        files,
      });

      const sanitizedEntity = await this.sanitizeOutput(entity, ctx);
      const transformedEntity = (this as any).transformResponse(sanitizedEntity);

      // Maybe return results in a nested format.
      if (isNested) {
        return serializeNestedMenu(transformedEntity, keepParentData);
      }

      return transformedEntity;
    },
  })
);
