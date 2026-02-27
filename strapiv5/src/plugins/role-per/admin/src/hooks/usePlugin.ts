import { useEffect, useState, useCallback } from 'react';
import { useFetchClient, useNotification } from '@strapi/admin/strapi-admin';
import cleanPermissions from '../utils/cleanPermissions';

export const usePlugins = () => {
  const { toggleNotification } = useNotification();
  const { get } = useFetchClient();

  const [permissions, setPermissions] = useState<Record<string, any>>({});
  const [routes, setRoutes] = useState<Record<string, any>>({});
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [permissionsRes, routesRes] = await Promise.all([
        get('/users-permissions/permissions'),
        get('/users-permissions/routes'),
      ]);
      setPermissions(cleanPermissions(permissionsRes.data.permissions));
      setRoutes(routesRes.data.routes ?? {});
    } catch (error: any) {
      toggleNotification({
        type: 'danger',
        message: error?.message || 'Failed to load permissions',
      });
    } finally {
      setIsLoading(false);
    }
  }, [get, toggleNotification]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    permissions,
    routes,
    getData: fetchData,
    isLoading,
  };
};

export const useRoles = () => {
  const { toggleNotification } = useNotification();
  const { get } = useFetchClient();

  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await get('/users-permissions/roles');
      setData(res.data.roles ?? []);
    } catch (error: any) {
      toggleNotification({
        type: 'danger',
        message: error?.message || 'Failed to load roles',
      });
    } finally {
      setIsLoading(false);
    }
  }, [get, toggleNotification]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    getData: fetchData,
    isLoading,
  };
};
