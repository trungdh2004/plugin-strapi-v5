import omit from 'lodash/omit';

export const sanitizeEntity = (entity: any) => {
  if (!entity) return entity;

  return omit(entity, [
    'createdAt',
    'updatedAt',
    'publishedAt',
    'created_at',
    'updated_at',
    'published_at',
  ]);
};

export default sanitizeEntity;
