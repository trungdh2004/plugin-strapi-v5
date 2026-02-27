export default {
  type: 'admin',
  routes: [
    {
      method: 'POST',
      path: '/upload-logo-web',
      handler: 'controller.uploadLogoWeb',
      config: {
        policies: [],
      },
    },
    {
      method: 'GET',
      path: '/logo-web',
      handler: 'controller.getLogoWebUrl',
      config: {
        policies: [],
      },
    },
    {
      method: 'POST',
      path: '/upload-logo-footer',
      handler: 'controller.uploadLogoFooter',
      config: {
        policies: [],
      },
    },
    {
      method: 'GET',
      path: '/logo-footer',
      handler: 'controller.getLogoFooterUrl',
      config: {
        policies: [],
      },
    },
    {
      method: 'POST',
      path: '/upload-favicon-web',
      handler: 'controller.uploadFaviconWeb',
      config: {
        policies: [],
      },
    },
    {
      method: 'GET',
      path: '/favicon-web',
      handler: 'controller.getFaviconWebUrl',
      config: {
        policies: [],
      },
    },
  ],
};
