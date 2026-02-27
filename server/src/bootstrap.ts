import type { Core } from '@strapi/strapi';
import cronEngine from './cron';

const bootstrap = async ({ strapi }: { strapi: Core.Strapi }) => {
  try {
    console.log('[CRON] Bootstrapping cron plugin');
    await cronEngine.init();
  } catch (error: any) {
    strapi.log.error('[CRON] Bootstrap error:', error.message);
  }
};

export default bootstrap;
