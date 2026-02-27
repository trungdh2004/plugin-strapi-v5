import { useFetchClient } from '@strapi/admin/strapi-admin';
import { PLUGIN_ID } from '../pluginId';

export const useCategoryApi = () => {
  const { get, post, put, del } = useFetchClient();

  const getAction = async (documentId?: string, params?: any) => {
    const url = documentId ? `/${PLUGIN_ID}/${documentId}` : `/${PLUGIN_ID}`;
    const { data } = await get(url, { params });
    return data;
  };

  const postAction = async (body: any) => {
    const { data } = await post(`/${PLUGIN_ID}`, body);
    return data;
  };

  const putAction = async (documentId: string, body: any) => {
    const { data } = await put(`/${PLUGIN_ID}/${documentId}`, body);
    return data;
  };

  const deleteAction = async (documentId: string) => {
    const { data } = await del(`/${PLUGIN_ID}/${documentId}`);
    return data;
  };

  const getItemsAction = async (params?: any) => {
    const { data } = await get(`/${PLUGIN_ID}/items`, { params });
    return data;
  };

  return {
    getAction,
    postAction,
    putAction,
    deleteAction,
    getItemsAction,
  };
};

export default useCategoryApi;
