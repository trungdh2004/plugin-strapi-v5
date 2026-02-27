import get from 'lodash/get';
import omit from 'lodash/omit';

import sortByOrder from './sort-by-order';

const getDescendants = (items: any[], parentDocId: string) => {
  const results: any[] = [];
  const children = items.filter((item) => {
    const itemParentDocId =
      get(item, 'parent.documentId') || get(item, 'parent.id') || get(item, 'parent');
    return itemParentDocId === parentDocId;
  });

  children.forEach((child) => {
    results.push({
      ...child,
      children: getDescendants(items, child.documentId || child.id),
    });
  });

  return sortByOrder(results);
};

const removeParentData = (items: any[]) =>
  items.reduce((acc, item) => {
    let sanitizedItem = omit(item, 'parent');
    sanitizedItem.children = removeParentData(item.children || []);

    return [...acc, sanitizedItem];
  }, []);

const serializeEntity = (data: any, keepParentData: boolean) => {
  const items = get(data, 'items', []);

  // Do nothing if there are no items to serialize.
  if (!items.length) {
    return data;
  }

  const rootItems = items.filter((item: any) => {
    const hasParent = !!(
      get(item, 'parent.documentId') ||
      get(item, 'parent.id') ||
      get(item, 'parent')
    );
    return !hasParent;
  });

  // Assign ordered and nested items to root items.
  const nestedItems = rootItems.reduce((acc: any[], item: any) => {
    const rootItem = {
      ...item,
      children: getDescendants(items, item.documentId || item.id),
    };

    return [...acc, rootItem];
  }, []);

  const sanitizedItems = !keepParentData ? removeParentData(nestedItems) : nestedItems;

  return {
    ...data,
    items: sortByOrder(sanitizedItems),
  };
};

const serializeNestedCategory = (res: any, keepParentData: boolean) => {
  const data = get(res, 'data', res);
  let sanitizedData;

  if (Array.isArray(data)) {
    sanitizedData = data.map((_data) => serializeEntity(_data, keepParentData));
  } else {
    sanitizedData = serializeEntity(data, keepParentData);
  }

  if (res.data) {
    return {
      ...res,
      data: sanitizedData,
    };
  }

  return sanitizedData;
};

export default serializeNestedCategory;
