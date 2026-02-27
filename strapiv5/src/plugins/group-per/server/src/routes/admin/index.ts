export default {
  type: 'admin',
  routes: [
    {
      method: 'GET',
      path: '/',
      handler: 'featureController.index',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
    {
      method: 'POST',
      path: '/createFeature',
      handler: 'featureController.createFeature',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
    {
      method: 'PUT',
      path: '/updateFeature/:documentId',
      handler: 'featureController.updateFeature',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
    {
      method: 'GET',
      path: '/findOneFeature/:documentId',
      handler: 'featureController.findOneFeature',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
    {
      method: 'DELETE',
      path: '/deleteFeature/:documentId',
      handler: 'featureController.deleteFeature',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
    {
      method: 'GET',
      path: '/feature',
      handler: 'featureController.listFeatures',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
    {
      method: 'PUT',
      path: '/updateActive/:documentId',
      handler: 'featureController.activeFeature',
      config: {
        policies: ['admin::isAuthenticatedAdmin'],
      },
    },
  ],
};
