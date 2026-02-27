import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { useNotification } from '@strapi/admin/strapi-admin';
import useFeatureApi from '../hooks/useFeatureApi';
import DetailFeature from './DetailFeature';
import { initForm } from '../constants/initForm';
import { PLUGIN_ID } from '../pluginId';

const CreateFeature = () => {
  const { toggleNotification } = useNotification();
  const { createFeature } = useFeatureApi();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: (body: any) => createFeature(body),
    onError(error: any) {
      toggleNotification({
        type: 'danger',
        message: error?.response?.data?.error?.message || 'Failed to create feature',
      });
    },
    onSuccess() {
      toggleNotification({
        type: 'success',
        message: 'Feature created successfully',
      });
      navigate(`/plugins/${PLUGIN_ID}`);
    },
  });

  const handleSubmit = async (values: any) => {
    mutation.mutate(values);
  };

  return (
    <DetailFeature
      init={initForm}
      onSubmit={handleSubmit}
      isLoadingMute={mutation.isPending}
      isLoading={false}
    />
  );
};

export { CreateFeature };
export default CreateFeature;
