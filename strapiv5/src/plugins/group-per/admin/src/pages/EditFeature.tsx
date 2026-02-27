import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNotification } from '@strapi/admin/strapi-admin';
import useFeatureApi from '../hooks/useFeatureApi';
import DetailFeature from './DetailFeature';

const EditFeature = () => {
  const { toggleNotification } = useNotification();
  const { findOneFeature, updateFeature } = useFeatureApi();
  const { documentId } = useParams<{ documentId: string }>();
  const queryClient = useQueryClient();

  const { data, isLoading: isLoadingRole } = useQuery({
    queryKey: ['group-per', 'feature', documentId],
    queryFn: async () => {
      if (!documentId) return null;
      return findOneFeature(documentId);
    },
    enabled: !!documentId,
  });

  const mutation = useMutation({
    mutationFn: (body: any) => updateFeature(documentId!, body),
    onError(error: any) {
      toggleNotification({
        type: 'danger',
        message: error?.response?.data?.error?.message || 'Failed to update feature',
      });
    },
    async onSuccess() {
      toggleNotification({
        type: 'success',
        message: 'Feature updated successfully',
      });
      queryClient.invalidateQueries({ queryKey: ['group-per', 'feature', documentId] });
    },
  });

  const handleSubmit = async (values: any) => {
    mutation.mutate(values);
  };

  const format = data
    ? {
        ...data,
        actions:
          data?.actions?.map((ac: any) => ({
            ...ac,
            actions: ac.actions ? ac.actions : [],
          })) || [],
      }
    : null;

  return (
    <DetailFeature
      init={format}
      onSubmit={handleSubmit}
      isLoadingMute={mutation.isPending}
      isLoading={isLoadingRole}
    />
  );
};

export { EditFeature };
export default EditFeature;
