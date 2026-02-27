import { PLUGIN_ID } from './pluginId';
import { Initializer, PluginIcon } from './components';
import getTrad from './utils/getTrad';

export default {
  register(app: any) {
    app.addMenuLink({
      to: `plugins/${PLUGIN_ID}`,
      icon: PluginIcon,
      intlLabel: {
        id: getTrad('plugin.name'),
        defaultMessage: 'Category',
      },
      Component: async () => {
        const { App } = await import('./pages/App');
        return App;
      },
    });

    app.registerPlugin({
      id: PLUGIN_ID,
      initializer: Initializer,
      isReady: false,
      name: PLUGIN_ID,
    });
  },

  async bootstrap(app: any) {
    // Optional: add any bootstrap logic here
  },
};
