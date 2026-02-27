import type { Core } from '@strapi/strapi';
import get from 'lodash/get';

import config from '../config';
import { UID_CATEGORY, UID_CATEGORY_ITEM, PLUGIN_ID } from '../utils/constants';

const plugin = ({ strapi }: { strapi: Core.Strapi }) => ({
  async getConfig() {
    const data = await strapi.config.get(`plugin.${PLUGIN_ID}`, config.default);
    return data;
  },

  async getSchema() {
    // Access content types in Strapi v5
    const categoryModel = strapi.contentTypes[UID_CATEGORY];
    const categoryItemModel = strapi.contentTypes[UID_CATEGORY_ITEM];

    if (!categoryModel || !categoryItemModel) {
      throw new Error('Category or CategoryItem content type not found');
    }

    // Get content-manager service for configuration
    let categoryItemConfig: any = {};
    try {
      const contentTypes = strapi.plugin('content-manager').service('content-types');
      categoryItemConfig = await contentTypes.findConfiguration(categoryItemModel);
    } catch (error) {
      // If content-manager service is not available or method doesn't exist, continue without config
      console.warn('Could not load content-manager configuration:', (error as Error).message);
    }

    // Determine custom relation fields
    const omitRelations = [
      'parent',
      'root_menu',
      'createdBy',
      'updatedBy',
      'locale',
      'localizations',
    ];
    const categoryItemAttributes = categoryItemModel.attributes || {};

    const relationFields = Object.keys(categoryItemAttributes).filter((key) => {
      const attr = categoryItemAttributes[key] as any;
      return attr && attr.type === 'relation' && !omitRelations.includes(key);
    });

    // Build menu item attributes with relation metadata
    const menuItemAttributesWithMetadata: any = { ...categoryItemAttributes };

    for (const name of relationFields) {
      const attr = menuItemAttributesWithMetadata[name] as any;

      if (!attr || attr.type !== 'relation' || !attr.target) {
        continue;
      }

      const relationModel = strapi.contentTypes[attr.target];

      if (!relationModel) {
        continue;
      }

      // Try to get relation config
      let mainFieldName = 'id';
      let mainFieldType = 'string';

      try {
        const contentTypes = strapi.plugin('content-manager').service('content-types');
        const relationConfig = await contentTypes.findConfiguration(relationModel);
        mainFieldName = get(relationConfig, 'settings.mainField', 'id');

        const relationAttributes = (relationModel as any).attributes || {};
        if (mainFieldName && relationAttributes[mainFieldName]) {
          mainFieldType = relationAttributes[mainFieldName].type || 'string';
        }
      } catch (error) {
        // Use defaults if content-manager service is not available
        console.warn(
          `Could not load relation config for ${attr.target}:`,
          (error as Error).message
        );
      }

      const metadata = {
        relationType: attr.relation,
        targetModel: attr.target,
        mainField: {
          name: mainFieldName,
          schema: {
            type: mainFieldType,
          },
        },
        queryInfos: {
          shouldDisplayRelationLink: true,
        },
      };

      menuItemAttributesWithMetadata[name] = {
        ...attr,
        metadata,
      };
    }

    return {
      menu: (categoryModel as any).attributes || {},
      menuItem: menuItemAttributesWithMetadata,
    };
  },
});

export default plugin;
