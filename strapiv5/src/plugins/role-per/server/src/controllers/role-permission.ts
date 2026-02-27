import type { Core } from '@strapi/strapi';
import { errors } from '@strapi/utils';

const { ValidationError } = errors;

const rolePermissionController = ({ strapi }: { strapi: Core.Strapi }) => ({
  async index(ctx: any) {
    const body = ctx.request.body;
    const { permissions, roles } = body;

    if (!permissions || permissions.length === 0 || !roles || roles.length === 0) {
      throw new ValidationError('Permissions and roles cannot be empty');
    }

    const listData = await strapi.db.query('plugin::users-permissions.permission').findMany({
      where: {
        role: {
          id: {
            $in: roles.map((role: any) => Number(role)).filter(Boolean),
          },
        },
        action: {
          $in: permissions,
        },
      },
      populate: {
        role: {
          select: ['id', 'name'],
        },
      },
    });

    const newData = permissions
      .map((permissionId: string) => {
        return roles.map((roleId: string | number) => ({
          action: permissionId,
          role: roleId,
        }));
      })
      .flat();

    const filtered = newData.filter(
      (n: any) =>
        !listData.some((l: any) => l.action === n.action && String(l.role.id) === String(n.role))
    );

    const data = await Promise.all(
      filtered.map((item: any) =>
        strapi.db.query('plugin::users-permissions.permission').create({
          data: item,
        })
      )
    );

    return data;
  },
});

export default rolePermissionController;
