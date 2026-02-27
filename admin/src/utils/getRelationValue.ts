import get from 'lodash/get';

export const getRelationValue = (data: any, path: string) => {
  const value = get(data, path);

  if (!value) {
    return [];
  }

  return Array.isArray(value) ? value : [value];
};

export default getRelationValue;
