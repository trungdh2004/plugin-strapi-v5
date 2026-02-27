import React, { useCallback, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { useFormikContext } from 'formik';
import get from 'lodash/get';
import { v4 as uuid } from 'uuid';

import { MenuDataContext } from '../../contexts/MenuDataContext';
import { usePluginConfig } from '../../hooks/usePluginConfig';

/**
 * Helper: get the documentId of an item's parent.
 * In Strapi v5, parent is `{ documentId: "..." }` or null.
 */
const getParentDocId = (item: any): string | null => {
  const parent = item?.parent;
  if (!parent) return null;
  if (typeof parent === 'string') return parent;
  return parent.documentId ?? parent.id ?? null;
};

export const MenuDataProvider = ({ children, isCreating, menu }: any) => {
  const { values, setValues, setFieldValue, errors } = useFormikContext<any>();
  const { config, schema } = usePluginConfig();
  const [activeMenuItem, setActiveMenuItem] = useState<any>(null);

  const items: any[] = useMemo(() => get(values, 'items', []), [values]);

  const addMenuItem = useCallback(
    (parentDocId: string | null = null) => {
      const newItem = {
        documentId: `create-${uuid()}`,
        title: '',
        url: '',
        order: items.filter((item: any) => getParentDocId(item) === parentDocId).length,
        parent: parentDocId ? { documentId: parentDocId } : null,
      };

      setValues({
        ...values,
        items: [...items, newItem],
      });

      setActiveMenuItem(newItem);
    },
    [items, setValues, values]
  );

  const deleteMenuItem = useCallback(
    (docId: string) => {
      const findDescendants = (parentDocId: string): string[] => {
        const directChildren = items.filter((item: any) => getParentDocId(item) === parentDocId);
        return directChildren.reduce(
          (acc: string[], child: any) => [
            ...acc,
            child.documentId,
            ...findDescendants(child.documentId),
          ],
          []
        );
      };

      const idsToDelete = [docId, ...findDescendants(docId)];
      const newItems = items.filter((item: any) => !idsToDelete.includes(item.documentId));

      // Re-order siblings of the deleted item
      const deletedItem = items.find((item: any) => item.documentId === docId);
      if (deletedItem) {
        const parentDocIdOfDeleted = getParentDocId(deletedItem);
        const siblings = newItems.filter(
          (item: any) => getParentDocId(item) === parentDocIdOfDeleted
        );
        siblings
          .sort((a: any, b: any) => a.order - b.order)
          .forEach((sibling: any, index: number) => {
            sibling.order = index;
          });
      }

      setValues({ ...values, items: newItems });

      if (activeMenuItem && idsToDelete.includes(activeMenuItem.documentId)) {
        setActiveMenuItem(null);
      }
    },
    [items, activeMenuItem, setValues, values]
  );

  const moveMenuItem = useCallback(
    (docId: string, direction: number) => {
      const itemIndex = items.findIndex((item: any) => item.documentId === docId);
      if (itemIndex === -1) return;

      const item = items[itemIndex];
      const parentDocId = getParentDocId(item);

      const siblings = items
        .filter((s: any) => getParentDocId(s) === parentDocId)
        .sort((a: any, b: any) => a.order - b.order);

      const siblingIndex = siblings.findIndex((s: any) => s.documentId === docId);
      const destinationIndex = siblingIndex + direction;

      if (destinationIndex < 0 || destinationIndex >= siblings.length) return;

      const otherItem = siblings[destinationIndex];

      // Swap orders
      const oldOrder = item.order;
      item.order = otherItem.order;
      otherItem.order = oldOrder;

      setValues({ ...values });
    },
    [items, setValues, values]
  );

  const handleChange = useCallback(
    (e: any) => {
      const { name, value: val } = e.target;
      setFieldValue(name, val);
    },
    [setFieldValue]
  );

  const value = {
    activeMenuItem,
    addMenuItem,
    config,
    deleteMenuItem,
    errors,
    handleChange,
    isCreating,
    items,
    menu,
    modifiedData: values,
    moveMenuItem,
    schema,
    setActiveMenuItem,
  };

  return <MenuDataContext.Provider value={value}>{children}</MenuDataContext.Provider>;
};

MenuDataProvider.propTypes = {
  children: PropTypes.node.isRequired,
  isCreating: PropTypes.bool.isRequired,
  menu: PropTypes.object,
};

export default MenuDataProvider;
