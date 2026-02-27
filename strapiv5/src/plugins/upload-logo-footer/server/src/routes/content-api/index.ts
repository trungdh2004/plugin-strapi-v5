export default {
  type: 'content-api',
  routes: [
    {
      method: 'GET',
      path: '/logo-web',
      handler: 'controller.getLogoWebUrl',
      config: {
        policies: [],
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/logo-footer',
      handler: 'controller.getLogoFooterUrl',
      config: {
        policies: [],
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/favicon-web',
      handler: 'controller.getFaviconWebUrl',
      config: {
        policies: [],
        auth: false,
      },
    },
  ],
};
