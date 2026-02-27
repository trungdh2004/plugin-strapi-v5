import { Core } from '@strapi/strapi';
import { factories } from '@strapi/strapi';
import flattenDeep from 'lodash/flattenDeep';
import omit from 'lodash/omit';

import { UID_CATEGORY_ITEM } from '../utils/constants';
import { sanitizeEntity } from '../utils';

async function retryOperation(operation: () => Promise<any>, retries = 3) {
  while (retries > 0) {
    try {
      return await operation();
    } catch (error: any) {
      if (error.code === 'ER_LOCK_DEADLOCK') {
        retries--;
        if (retries === 0) throw error;
      } else {
        throw error;
      }
    }
  }
}

export default factories.createCoreService(
  UID_CATEGORY_ITEM as any,
  ({ strapi }: { strapi: Core.Strapi }) => ({
    async bulkCreateOrUpdate(items: any[], menuId: string) {
      const itemsToCreate = items.filter(
        (item) => !item.documentId || `${item.documentId}`.includes('create')
      );
      let itemsToUpdate = items.filter(
        (item) => item.documentId && !`${item.documentId}`.includes('create')
      );

      // Sort items by parent relationship before processing
      itemsToCreate.sort((a, b) => {
        const aHasParent = a.parent?.documentId || a.parent?.id;
        const bHasParent = b.parent?.documentId || b.parent?.id;
        if (aHasParent && !bHasParent) return 1;
        if (!aHasParent && bHasParent) return -1;
        return 0;
      });

      // Create new items
      let createdItems: any[] = [];
      for (const item of itemsToCreate) {
        const sanitizedItem = sanitizeEntity(
          item.parent &&
            typeof item.parent.documentId === 'string' &&
            item.parent.documentId.includes('create')
            ? omit(item, 'parent')
            : item
        );

        const data = await retryOperation(() =>
          strapi.documents(UID_CATEGORY_ITEM as any).create({
            data: {
              ...sanitizedItem,
              root_menu: menuId,
            },
          })
        );

        createdItems.push({
          ...data,
          createId: item.documentId,
        });
      }

      // Assign parent to newly created items
      itemsToCreate.forEach((item) => {
        const hasNewParent =
          item.parent &&
          typeof item.parent.documentId === 'string' &&
          item.parent.documentId.includes('create');

        if (hasNewParent) {
          const createdItem = createdItems.find((_item) => _item.createId === item.documentId);
          const createdParent = createdItems.find(
            (_item) => _item.createId === item.parent.documentId
          );

          if (!createdItem || !createdParent) {
            return;
          }

          itemsToUpdate.push({
            documentId: createdItem.documentId,
            parent: createdParent.documentId,
          });
        }
      });

      // Update items
      const updatedItems: any[] = [];
      for (const item of itemsToUpdate) {
        const sanitizedItem = sanitizeEntity(item);
        const docId = item.documentId;

        if (!docId || `${docId}`.includes('create')) continue;

        const data = await retryOperation(() =>
          strapi.documents(UID_CATEGORY_ITEM as any).update({
            documentId: docId as string,
            data: sanitizedItem,
          })
        );

        updatedItems.push(data);
      }

      return [
        ...createdItems.filter(
          (item) => !updatedItems.find((_item) => _item.documentId === item.documentId)
        ),
        ...updatedItems,
      ];
    },

    async bulkDelete(items: any[]) {
      let lastItemsToDelete = items.filter((item) => {
        return !item.parent || !items.find((_item) => item.parent.documentId === _item.documentId);
      });

      if (!lastItemsToDelete.length) {
        lastItemsToDelete = items;
      }

      const deleteLoop = (_items: any[]): any => {
        return _items.map((item) => {
          const children = items.filter((_item) => _item.parent?.documentId === item.documentId);

          if (children.length) {
            return [item.documentId, ...deleteLoop(children)];
          }

          return item.documentId;
        });
      };

      const itemsToDelete = flattenDeep(deleteLoop(lastItemsToDelete)).reverse();

      for (const docId of itemsToDelete) {
        await strapi.documents(UID_CATEGORY_ITEM as any).delete({
          documentId: docId as string,
        });
      }

      return itemsToDelete;
    },

    async findByRootMenu(menuId: string) {
      return await strapi.documents(UID_CATEGORY_ITEM as any).findMany({
        filters: {
          root_menu: menuId,
        },
      });
    },

    async search(query: any) {
      const { match = '', size = 5, page = 0, taxonomy = 'Categories' } = query;

      const filterParams: any = {
        start: Number(page) * Number(size),
        limit: Number(size),
        sort: 'updatedAt:desc',
        filters: {
          title: { $contains: match },
          // taxonomy: taxonomy // Commented out as in original if needed, but keeping logic
        },
        populate: '*',
      };

      const categories = await strapi.documents(UID_CATEGORY_ITEM as any).findMany(filterParams);

      // Count matches
      const totalMatchEntries = await strapi.documents(UID_CATEGORY_ITEM as any).findMany({
        filters: {
          title: { $contains: match },
        },
      });

      const totalPage = Math.ceil(totalMatchEntries.length / size);

      const data = categories.map((cate: any) => ({
        id: cate.documentId,
        documentId: cate.documentId,
        name: cate?.title,
        href: cate?.url,
        count: cate?.news?.length,
        thumbnail: cate?.thumbnail?.url,
        desc: cate?.desc,
        color: cate?.bgColor,
        taxonomy: 'category',
      }));

      return {
        data,
        totalPage,
        totalMatch: totalMatchEntries.length,
      };
    },
  })
);
