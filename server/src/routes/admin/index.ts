export default {
  type: 'admin',
  routes: [
    {
      method: 'GET',
      path: '/cron-jobs',
      handler: 'cronJobController.getAll',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
    {
      method: 'GET',
      path: '/cron-jobs/:id',
      handler: 'cronJobController.getOne',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
    {
      method: 'POST',
      path: '/cron-jobs',
      handler: 'cronJobController.create',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
    {
      method: 'PUT',
      path: '/cron-jobs/:id',
      handler: 'cronJobController.update',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
    {
      method: 'PUT',
      path: '/cron-jobs/activate/:id',
      handler: 'cronJobController.activate',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
    {
      method: 'PUT',
      path: '/cron-jobs/deactivate/:id',
      handler: 'cronJobController.deactivate',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
    {
      method: 'DELETE',
      path: '/cron-jobs/:id',
      handler: 'cronJobController.delete',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
    {
      method: 'POST',
      path: '/runManually',
      handler: 'cronJobController.runManually',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
  ],
};
