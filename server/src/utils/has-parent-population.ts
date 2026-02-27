import get from 'lodash/get';
import has from 'lodash/has';

const hasParentPopulation = (params: any) => {
  const populate = get(params, 'populate');

  if (Array.isArray(populate)) {
    return populate.includes('items.parent');
  }

  const itemsPopulate = get(populate, 'items.populate');

  if (Array.isArray(itemsPopulate)) {
    return itemsPopulate.includes('parent');
  }

  return has(itemsPopulate, 'parent');
};

export default hasParentPopulation;
