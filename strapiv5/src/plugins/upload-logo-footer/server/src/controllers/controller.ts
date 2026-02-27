import type { Core } from '@strapi/strapi';

const SYS_CONFIG_UID = 'api::sys-config.sys-config';

const controller = ({ strapi }: { strapi: Core.Strapi }) => ({
  /**
   * Upload logo web
   */
  async uploadLogoWeb(ctx: any) {
    try {
      if (!ctx.request.files || !ctx.request.files.logo) {
        return ctx.badRequest('Không có file logo được tải lên');
      }

      const logoFile = ctx.request.files.logo;

      const uploadService = strapi.plugin('upload').service('upload');
      const [uploadedFile] = await uploadService.upload({
        data: {
          fileInfo: {
            name: 'Logo_web',
            alternativeText: 'Logo trang web',
          },
        },
        files: logoFile,
      });

      if (!uploadedFile) {
        return ctx.internalServerError('Không thể tải lên logo');
      }

      const logoUrl = uploadedFile.url;

      const logoConfig = await strapi.documents(SYS_CONFIG_UID as any).findMany({
        filters: { name: 'Logo_web' },
        limit: 1,
      });

      if (logoConfig && logoConfig.length > 0) {
        await strapi.documents(SYS_CONFIG_UID as any).update({
          documentId: logoConfig[0].documentId,
          data: {
            value_1: logoUrl,
            last_updated: new Date(),
          } as any,
        });
      }

      ctx.send({
        success: true,
        message: 'Tải lên logo thành công',
        url: logoUrl,
      });
    } catch (error: any) {
      ctx.badRequest(`Lỗi khi tải lên logo: ${error.message}`);
    }
  },

  /**
   * Get logo web URL
   */
  async getLogoWebUrl(ctx: any) {
    try {
      const logoConfig = await strapi.documents(SYS_CONFIG_UID as any).findMany({
        filters: { name: 'Logo_web' },
        limit: 1,
      });

      if (logoConfig && logoConfig.length > 0) {
        ctx.send({
          success: true,
          url: (logoConfig[0] as any).value_1,
        });
      } else {
        ctx.send({
          success: false,
          message: 'Không tìm thấy logo',
          url: null,
        });
      }
    } catch (error: any) {
      ctx.badRequest(`Lỗi khi lấy logo: ${error.message}`);
    }
  },

  /**
   * Upload logo footer
   */
  async uploadLogoFooter(ctx: any) {
    try {
      if (!ctx.request.files || !ctx.request.files.logo) {
        return ctx.badRequest('Không có file logo được tải lên');
      }

      const logoFile = ctx.request.files.logo;

      const uploadService = strapi.plugin('upload').service('upload');
      const [uploadedFile] = await uploadService.upload({
        data: {
          fileInfo: {
            name: 'Logo_footer',
            alternativeText: 'Logo footer trang web',
          },
        },
        files: logoFile,
      });

      if (!uploadedFile) {
        return ctx.internalServerError('Không thể tải lên logo');
      }

      const logoUrl = uploadedFile.url;

      const logoConfig = await strapi.documents(SYS_CONFIG_UID as any).findMany({
        filters: { name: 'Logo_footer' },
        limit: 1,
      });

      if (logoConfig && logoConfig.length > 0) {
        await strapi.documents(SYS_CONFIG_UID as any).update({
          documentId: logoConfig[0].documentId,
          data: {
            value_1: logoUrl,
            last_updated: new Date(),
          } as any,
        });
      }

      ctx.send({
        success: true,
        message: 'Tải lên logo footer thành công',
        url: logoUrl,
      });
    } catch (error: any) {
      ctx.badRequest(`Lỗi khi tải lên logo: ${error.message}`);
    }
  },

  /**
   * Get logo footer URL
   */
  async getLogoFooterUrl(ctx: any) {
    try {
      const logoConfig = await strapi.documents(SYS_CONFIG_UID as any).findMany({
        filters: { name: 'Logo_footer' },
        limit: 1,
      });

      if (logoConfig && logoConfig.length > 0) {
        ctx.send({
          success: true,
          url: (logoConfig[0] as any).value_1,
        });
      } else {
        ctx.send({
          success: false,
          message: 'Không tìm thấy logo',
          url: null,
        });
      }
    } catch (error: any) {
      ctx.badRequest(`Lỗi khi lấy logo: ${error.message}`);
    }
  },

  /**
   * Upload favicon web
   */
  async uploadFaviconWeb(ctx: any) {
    try {
      if (!ctx.request.files || !ctx.request.files.favicon) {
        return ctx.badRequest('Không có file favicon được tải lên');
      }

      const faviconFile = ctx.request.files.favicon;

      const uploadService = strapi.plugin('upload').service('upload');
      const [uploadedFile] = await uploadService.upload({
        data: {
          fileInfo: {
            name: 'Favicon_web',
            alternativeText: 'Favicon trang web',
          },
        },
        files: faviconFile,
      });

      if (!uploadedFile) {
        return ctx.internalServerError('Không thể tải lên favicon');
      }

      const faviconUrl = uploadedFile.url;

      const faviconConfig = await strapi.documents(SYS_CONFIG_UID as any).findMany({
        filters: { name: 'Favicon_web' },
        limit: 1,
      });

      if (faviconConfig && faviconConfig.length > 0) {
        await strapi.documents(SYS_CONFIG_UID as any).update({
          documentId: faviconConfig[0].documentId,
          data: {
            value_1: faviconUrl,
            last_updated: new Date(),
          } as any,
        });
      }

      ctx.send({
        success: true,
        message: 'Tải lên favicon thành công',
        url: faviconUrl,
      });
    } catch (error: any) {
      ctx.badRequest(`Lỗi khi tải lên favicon: ${error.message}`);
    }
  },

  /**
   * Get favicon web URL
   */
  async getFaviconWebUrl(ctx: any) {
    try {
      const faviconConfig = await strapi.documents(SYS_CONFIG_UID as any).findMany({
        filters: { name: 'Favicon_web' },
        limit: 1,
      });

      if (faviconConfig && faviconConfig.length > 0) {
        ctx.send({
          success: true,
          url: (faviconConfig[0] as any).value_1,
        });
      } else {
        ctx.send({
          success: false,
          message: 'Không tìm thấy favicon',
          url: null,
        });
      }
    } catch (error: any) {
      ctx.badRequest(`Lỗi khi lấy favicon: ${error.message}`);
    }
  },
});

export default controller;
