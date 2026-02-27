import { useQuery } from '@tanstack/react-query';
import { useFetchClient, useNotification } from '@strapi/admin/strapi-admin';

import { PLUGIN_ID } from '../pluginId';

export const usePluginConfig = () => {
  const { get } = useFetchClient();
  const { toggleNotification } = useNotification();

  const { data, isLoading, error } = useQuery({
    queryKey: [PLUGIN_ID, 'config'],
    queryFn: async () => {
      const { data } = await get(`/${PLUGIN_ID}/config`);
      return data ?? {};
    },
  });

  if (error) {
    toggleNotification({
      type: 'danger',
      message: 'An error occurred while loading plugin configuration',
    });
  }

  return {
    isLoading,
    config: data?.config ?? { maxDepth: 3, layouts: {} },
    schema: data?.schema ?? {},
  };
};

export default usePluginConfig;
