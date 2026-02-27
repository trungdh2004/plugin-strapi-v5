import { useFetchClient } from '@strapi/admin/strapi-admin';
import { PLUGIN_ID } from '../pluginId';

const useRolePermissionApi = () => {
  const { post } = useFetchClient();

  const postRolePermission = async (body: {
    permissions: string[];
    roles: (string | number)[];
  }) => {
    const res = await post(`/${PLUGIN_ID}/role-permission`, body);
    return res.data;
  };

  return {
    postRolePermission,
  };
};

export default useRolePermissionApi;
