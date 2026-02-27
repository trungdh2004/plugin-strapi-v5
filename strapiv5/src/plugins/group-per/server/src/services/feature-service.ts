import type { Core } from '@strapi/strapi';
import { errors } from '@strapi/utils';

const { ValidationError } = errors;

const FEATURE_UID = 'plugin::group-per.feature' as const;
const ACTION_UID = 'plugin::group-per.action' as const;

const featureService = ({ strapi }: { strapi: Core.Strapi }) => ({
  async getWelcomeMessage() {
    return 'Welcome to group-per service';
  },

  async createFeature(data: {
    name: string;
    description?: string;
    is_owner?: boolean;
    actions?: any[];
  }) {
    const { name, description, is_owner, actions } = data;

    const newFeature = await strapi.documents(FEATURE_UID).create({
      data: {
        name,
        description,
        is_owner: is_owner ?? false,
      } as any,
    });

    if (!actions || actions.length === 0) return newFeature;

    await Promise.all(
      actions.map((permission: any) =>
        strapi.documents(ACTION_UID).create({
          data: {
            name: permission.name,
            description: permission.description,
            feature: newFeature.documentId,
            actions: permission.actions ? permission.actions : [],
            is_owner: permission.is_owner ?? false,
          } as any,
        })
      )
    );

    return newFeature;
  },

  async findOneFeature(documentId: string) {
    const feature = await strapi.documents(FEATURE_UID).findOne({
      documentId,
      populate: {
        actions: true,
      },
    });
    return feature;
  },

  async updateFeature(data: {
    documentId: string;
    name: string;
    description?: string;
    is_owner?: boolean;
    actions?: any[];
  }) {
    const { documentId, name, description, is_owner, actions } = data;

    const check = await strapi.documents(FEATURE_UID).findOne({
      documentId,
    });
    if (!check) {
      throw new ValidationError('Feature not found');
    }

    const updatedFeature = await strapi.documents(FEATURE_UID).update({
      documentId,
      data: {
        name,
        description,
        is_owner: is_owner ?? false,
      } as any,
    });

    // Get existing actions for this feature
    const associatedActions = await strapi.documents(ACTION_UID).findMany({
      filters: { feature: { documentId } } as any,
    });

    const existingDocIds = associatedActions
      .filter((action: any) => action.documentId)
      .map((a: any) => a.documentId);

    const toDelete = existingDocIds.filter(
      (actionDocId: string) => !actions?.some((perm: any) => perm.documentId === actionDocId)
    );

    if (toDelete.length > 0) {
      await Promise.all(
        toDelete.map((actionDocId: string) =>
          strapi.documents(ACTION_UID).delete({ documentId: actionDocId })
        )
      );
    }

    if (actions) {
      await Promise.all(
        actions.map((permission: any) => {
          if (permission.documentId) {
            return strapi.documents(ACTION_UID).update({
              documentId: permission.documentId,
              data: {
                name: permission.name,
                description: permission.description,
                actions: permission.actions ? permission.actions : [],
                is_owner: permission.is_owner ?? false,
              } as any,
            });
          }
          return strapi.documents(ACTION_UID).create({
            data: {
              name: permission.name,
              description: permission.description,
              feature: updatedFeature!.documentId,
              actions: permission.actions ? permission.actions : [],
              is_owner: permission.is_owner ?? false,
            } as any,
          });
        })
      );
    }

    return updatedFeature;
  },

  async activeFeature(documentId: string, isActive: boolean) {
    const updatedFeature = await strapi.documents(FEATURE_UID).update({
      documentId,
      data: {
        is_active: isActive,
      } as any,
    });

    const listAction = await strapi.documents(ACTION_UID).findMany({
      filters: { feature: { documentId } } as any,
    });

    await Promise.allSettled(
      listAction.map((action: any) =>
        strapi.documents(ACTION_UID).update({
          documentId: action.documentId,
          data: {
            is_active: isActive,
          } as any,
        })
      )
    );

    return updatedFeature;
  },

  async findFeature(query: { pageSize?: number | string; page?: number | string }) {
    const { pageSize = 10, page = 1 } = query;
    const parsedPageSize = parseInt(String(pageSize), 10);
    const parsedPage = parseInt(String(page), 10);
    const skip = Math.max(0, parsedPage - 1) * parsedPageSize;

    const features = await strapi.documents(FEATURE_UID).findMany({
      populate: {
        actions: true,
      },
      sort: { createdAt: 'desc' },
      start: skip,
      limit: parsedPageSize,
    } as any);

    const totalCount = await strapi.documents(FEATURE_UID).count({});

    return {
      data: features,
      meta: {
        page: parsedPage,
        pageSize: parsedPageSize,
        total: totalCount,
        pageCount: Math.ceil(totalCount / parsedPageSize),
      },
    };
  },

  async deleteFeature(documentId: string) {
    const existing = await this.findOneFeature(documentId);

    if (!existing) {
      throw new ValidationError('Feature not found');
    }

    await strapi.documents(FEATURE_UID).delete({ documentId });

    if (existing.actions && existing.actions.length > 0) {
      await Promise.all(
        existing.actions.map((action: any) =>
          strapi.documents(ACTION_UID).delete({ documentId: action.documentId })
        )
      );
    }

    return 'Feature and associated actions deleted successfully';
  },
});

export default featureService;
