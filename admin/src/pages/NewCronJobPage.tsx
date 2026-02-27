import { useNavigate } from 'react-router-dom';
import { Box, Typography } from '@strapi/design-system';
import { Page } from '@strapi/strapi/admin';

import { PLUGIN_ID } from '../pluginId';
import { useCronApi } from '../hooks/useCronApi';
import { CronJobForm } from '../components/CronJobForm';

const NewCronJobPage = () => {
  const navigate = useNavigate();
  const { createCronJob } = useCronApi();

  async function handleFormSubmit({
    input,
    setErrors,
  }: {
    input: any;
    setErrors: (e: any) => void;
  }) {
    try {
      await createCronJob(input);
      navigate(`/plugins/${PLUGIN_ID}`);
    } catch (error: any) {
      if (error?.response?.data?.error?.details?.errors) {
        const errors: Record<string, string> = {};
        error.response.data.error.details.errors.forEach((e: any) => {
          const attrName = e.path?.[0];
          if (attrName) errors[attrName] = e.message;
        });
        setErrors(errors);
      }
    }
  }

  return (
    <Page.Main minHeight="100vh" background="neutral100">
      <Box>
        <Box
          paddingLeft={10}
          paddingRight={10}
          paddingTop={6}
          paddingBottom={6}
          background="neutral0"
        >
          <Typography variant="alpha" tag="h1">
            New cron job
          </Typography>
        </Box>
        <Box padding={10} background="neutral100">
          <Box>
            <CronJobForm handleSubmit={handleFormSubmit} />
          </Box>
        </Box>
      </Box>
    </Page.Main>
  );
};

export { NewCronJobPage };
