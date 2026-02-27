import { useFetchClient } from '@strapi/admin/strapi-admin';
import { PLUGIN_ID } from '../pluginId';

export const useCronApi = () => {
  const { get, post, put, del } = useFetchClient();

  const getAllCronJobs = async () => {
    const { data } = await get(`/${PLUGIN_ID}/cron-jobs`);
    return data;
  };

  const getCronJob = async (documentId: string) => {
    const { data } = await get(`/${PLUGIN_ID}/cron-jobs/${documentId}`);
    return data;
  };

  const createCronJob = async (body: any) => {
    const { data } = await post(`/${PLUGIN_ID}/cron-jobs`, body);
    return data;
  };

  const updateCronJob = async (documentId: string, body: any) => {
    const { data } = await put(`/${PLUGIN_ID}/cron-jobs/${documentId}`, body);
    return data;
  };

  const activateCronJob = async (documentId: string) => {
    const { data } = await put(`/${PLUGIN_ID}/cron-jobs/activate/${documentId}`);
    return data;
  };

  const deactivateCronJob = async (documentId: string) => {
    const { data } = await put(`/${PLUGIN_ID}/cron-jobs/deactivate/${documentId}`);
    return data;
  };

  const deleteCronJob = async (documentId: string) => {
    const { data } = await del(`/${PLUGIN_ID}/cron-jobs/${documentId}`);
    return data;
  };

  const runManually = async (ids: string[]) => {
    const { data } = await post(`/${PLUGIN_ID}/runManually`, { ids });
    return data;
  };

  return {
    getAllCronJobs,
    getCronJob,
    createCronJob,
    updateCronJob,
    activateCronJob,
    deactivateCronJob,
    deleteCronJob,
    runManually,
  };
};
