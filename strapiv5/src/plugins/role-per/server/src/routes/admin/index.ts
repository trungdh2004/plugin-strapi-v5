export default {
  type: 'admin',
  routes: [
    {
      method: 'POST',
      path: '/role-permission',
      handler: 'rolePermission.index',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
  ],
};
