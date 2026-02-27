export default [
  {
    method: 'GET',
    path: '/',
    handler: 'category.find',
    config: {
      auth: false,
    },
  },
  {
    method: 'GET',
    path: '/:id',
    handler: 'category.findOne',
    config: {
      auth: false,
    },
  },
];
