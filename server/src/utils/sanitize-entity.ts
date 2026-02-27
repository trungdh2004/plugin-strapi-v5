import omit from 'lodash/omit';

const sanitizeEntity = (entity: any) =>
  omit(entity, [
    'id',
    'documentId',
    'created_at',
    'created_by',
    'createdAt',
    'createdBy',
    'updated_at',
    'updated_by',
    'updatedAt',
    'updatedBy',
    'publishedAt',
    'published_at',
  ]);

export default sanitizeEntity;
