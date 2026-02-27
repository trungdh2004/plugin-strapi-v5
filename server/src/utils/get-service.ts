import { PLUGIN_ID } from './constants';

const getService = (name: string) => (strapi as any).plugin(PLUGIN_ID).service(name);

export default getService;
