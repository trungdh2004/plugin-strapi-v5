export default [
  {
    method: 'GET',
    path: '/items',
    handler: 'category-item.find',
    config: {
      policies: ['admin::isAuthenticatedAdmin'],
    },
  },
  {
    method: 'GET',
    path: '/items/searchCategories',
    handler: 'category-item.search',
    config: {
      policies: ['admin::isAuthenticatedAdmin'],
    },
  },
  {
    method: 'GET',
    path: '/items/:id',
    handler: 'category-item.findOne',
    config: {
      policies: ['admin::isAuthenticatedAdmin'],
    },
  },
  {
    method: 'POST',
    path: '/items',
    handler: 'category-item.create',
    config: {
      policies: ['admin::isAuthenticatedAdmin'],
    },
  },
  {
    method: 'PUT',
    path: '/items/:id',
    handler: 'category-item.update',
    config: {
      policies: ['admin::isAuthenticatedAdmin'],
    },
  },
  {
    method: 'DELETE',
    path: '/items/:id',
    handler: 'category-item.delete',
    config: {
      policies: ['admin::isAuthenticatedAdmin'],
    },
  },
];
