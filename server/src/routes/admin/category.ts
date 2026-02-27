export default [
  {
    method: 'GET',
    path: '/config',
    handler: 'category.config',
    config: {
      policies: ['admin::isAuthenticatedAdmin'],
    },
  },
  {
    method: 'GET',
    path: '/',
    handler: 'category.find',
    config: {
      policies: ['admin::isAuthenticatedAdmin'],
    },
  },
  {
    method: 'GET',
    path: '/:id',
    handler: 'category.findOne',
    config: {
      policies: ['admin::isAuthenticatedAdmin'],
    },
  },
  {
    method: 'POST',
    path: '/',
    handler: 'category.create',
    config: {
      policies: ['admin::isAuthenticatedAdmin'],
    },
  },
  {
    method: 'PUT',
    path: '/:id',
    handler: 'category.update',
    config: {
      policies: ['admin::isAuthenticatedAdmin'],
    },
  },
  {
    method: 'DELETE',
    path: '/:id',
    handler: 'category.delete',
    config: {
      policies: ['admin::isAuthenticatedAdmin'],
    },
  },
];
