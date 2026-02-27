import { useFetchClient } from '@strapi/admin/strapi-admin';
import { PLUGIN_ID } from '../pluginId';

const useFeatureApi = () => {
  const { get, post, put, del } = useFetchClient();

  const listFeatures = async (page: number = 1, pageSize: number = 10) => {
    const { data } = await get(`/${PLUGIN_ID}/feature?page=${page}&pageSize=${pageSize}`);
    return data;
  };

  const findOneFeature = async (documentId: string) => {
    const { data } = await get(`/${PLUGIN_ID}/findOneFeature/${documentId}`);
    return data;
  };

  const createFeature = async (body: any) => {
    const { data } = await post(`/${PLUGIN_ID}/createFeature`, body);
    return data;
  };

  const updateFeature = async (documentId: string, body: any) => {
    const { data } = await put(`/${PLUGIN_ID}/updateFeature/${documentId}`, body);
    return data;
  };

  const deleteFeature = async (documentId: string) => {
    const { data } = await del(`/${PLUGIN_ID}/deleteFeature/${documentId}`);
    return data;
  };

  const updateActive = async (documentId: string, isActive: boolean) => {
    const { data } = await put(`/${PLUGIN_ID}/updateActive/${documentId}`, { isActive });
    return data;
  };

  return {
    listFeatures,
    findOneFeature,
    createFeature,
    updateFeature,
    deleteFeature,
    updateActive,
  };
};

export default useFeatureApi;
