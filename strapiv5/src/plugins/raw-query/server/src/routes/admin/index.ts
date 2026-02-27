export default {
  type: 'admin',
  routes: [
    {
      method: 'POST',
      path: '/execute',
      handler: 'rawQuery.execute',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
  ],
};
