export default [
  {
    method: 'GET',
    path: '/items',
    handler: 'category-item.find',
    config: {
      auth: false,
    },
  },
  {
    method: 'GET',
    path: '/items/:id',
    handler: 'category-item.findOne',
    config: {
      auth: false,
    },
  },
  {
    method: 'GET',
    path: '/items/searchCategories',
    handler: 'category-item.search',
    config: {
      auth: false, // Keeping it public for search if needed
    },
  },
];
