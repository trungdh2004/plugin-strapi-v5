import { Core } from '@strapi/strapi';
import { factories } from '@strapi/strapi';
import get from 'lodash/get';
import omit from 'lodash/omit';
import pick from 'lodash/pick';

import { UID_CATEGORY } from '../utils/constants';
import { getService } from '../utils';

export default factories.createCoreService(
  UID_CATEGORY as any,
  ({ strapi }: { strapi: Core.Strapi }) => ({
    async create(params: any) {
      const { data } = params;
      const menuData = pick(data, ['title', 'slug', 'locale']);
      const menuItemsData = get(data, 'items', []);

      // Create new menu.
      const entity = await super.create({ ...params, data: menuData });
      const documentId = entity.documentId;

      // Create or update menu items.
      if (menuItemsData.length) {
        await getService('category-item').bulkCreateOrUpdate(menuItemsData, documentId);
      }

      // Rely on document service to find with params if needed,
      // but typically create returns the created entity.
      return strapi.documents(UID_CATEGORY as any).findOne({
        documentId,
        ...omit(params, ['data', 'files']),
      });
    },

    async update(documentId: string, params: any) {
      const { data } = params;

      // Get the menu we are about to update so we can compare it to new data.
      const entityToUpdate = await strapi.documents(UID_CATEGORY as any).findOne({
        documentId,
        populate: ['items', 'items.parent'],
      });

      const menuData = pick(data, ['title', 'slug', 'locale']);
      const menuItemsData = get(data, 'items', []);
      const prevItemsData = get(entityToUpdate, 'items', []);

      // Compare new menu items to existing items to determine which can be deleted.
      const itemsToDelete = prevItemsData.filter((item: any) => {
        return !menuItemsData.find(
          (_item: any) => _item.documentId === item.documentId
        );
      });

      // First, delete menu items that were removed from the menu.
      if (itemsToDelete.length) {
        await getService('category-item').bulkDelete(itemsToDelete);
      }

      // Next, create or update menu items.
      if (menuItemsData.length) {
        await getService('category-item').bulkCreateOrUpdate(menuItemsData, documentId);
      }

      // Finally, update the menu.
      return await super.update(documentId, {
        ...params,
        data: menuData,
      });
    },

    async delete(documentId: string) {
      // First, delete menu items belonging to the menu that will be deleted.
      const itemsToDelete = await getService('category-item').findByRootMenu(documentId);

      if (itemsToDelete.length) {
        await getService('category-item').bulkDelete(itemsToDelete);
      }

      // Finally, delete the menu.
      return await super.delete(documentId);
    },
  })
);
