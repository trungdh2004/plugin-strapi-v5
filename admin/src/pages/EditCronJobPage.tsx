import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Divider, Flex, Typography, Field, TextInput, Badge } from '@strapi/design-system';
import { Page } from '@strapi/strapi/admin';

import { PLUGIN_ID } from '../pluginId';
import { useCronApi } from '../hooks/useCronApi';
import { CronJobForm } from '../components/CronJobForm';
import { formatDateTime } from '../utils/date';

const EditCronJobPage = () => {
  const { id } = useParams<{ id: string }>();
  const [cronJob, setCronJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { getCronJob, updateCronJob } = useCronApi();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getCronJob(id)
      .then((data) => setCronJob(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Page.Loading />;
  if (!cronJob) return <Page.Error />;

  const latestExecutionLog = Array.isArray(cronJob.latestExecutionLog)
    ? cronJob.latestExecutionLog.join('\n')
    : JSON.stringify(cronJob.latestExecutionLog, null, '\t');

  async function handleFormSubmit({
    input,
    setErrors,
  }: {
    input: any;
    setErrors: (e: any) => void;
  }) {
    try {
      await updateCronJob(cronJob.documentId, input);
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

  const statusColor =
    cronJob.status === 'Running'
      ? 'success'
      : cronJob.status === 'Error'
        ? 'danger'
        : cronJob.status === 'Completed'
          ? 'secondary'
          : 'alternative';

  return (
    <Page.Main minHeight="100vh" background="neutral100">
      <Box
        paddingLeft={10}
        paddingRight={10}
        paddingTop={6}
        paddingBottom={6}
        background="neutral0"
      >
        <Flex justifyContent="space-between" alignItems="center">
          <Typography variant="alpha" tag="h1">
            Edit cron job
          </Typography>
          <Badge {...({ [statusColor]: true } as any)}>{cronJob.status || 'Idle'}</Badge>
        </Flex>
      </Box>

      <Box padding={10} background="neutral100">
        <Flex gap={4} alignItems="flex-start" wrap="wrap">
          {/* Main form */}
          <Box flex="1" minWidth="0">
            <CronJobForm initialData={cronJob} handleSubmit={handleFormSubmit} />
          </Box>

          {/* Sidebar */}
          <Box width="320px" flexShrink={0}>
            <Box
              background="neutral0"
              padding={6}
              borderColor="neutral150"
              hasRadius
              shadow="tableShadow"
              width="100%"
            >
              <Flex direction="column" gap={4} width="100%">
                <Box width="100%">
                  <Typography variant="sigma" textColor="neutral600" textTransform="uppercase">
                    Information
                  </Typography>
                  <Divider style={{ marginTop: '8px' }} />
                </Box>

                <Box width="100%">
                  <Field.Root>
                    <Field.Label>Iterations Count</Field.Label>
                    <TextInput
                      value={
                        cronJob.iterationsCount != null ? String(cronJob.iterationsCount) : '0'
                      }
                      disabled
                    />
                  </Field.Root>
                </Box>

                <Box width="100%">
                  <Field.Root>
                    <Field.Label>Status</Field.Label>
                    <TextInput value={cronJob.status || 'Idle'} disabled />
                  </Field.Root>
                </Box>

                <Box width="100%">
                  <Field.Root>
                    <Field.Label>Last Run</Field.Label>
                    <TextInput
                      value={cronJob.lastRun ? formatDateTime(cronJob.lastRun) : '—'}
                      disabled
                    />
                  </Field.Root>
                </Box>

                <Box width="100%">
                  <Typography variant="sigma" textColor="neutral600" textTransform="uppercase">
                    Execution Log
                  </Typography>
                  <Divider style={{ marginTop: '8px', marginBottom: '8px' }} />
                  <Box
                    padding={3}
                    background="neutral150"
                    hasRadius
                    style={{
                      maxHeight: '300px',
                      overflow: 'auto',
                      fontFamily:
                        '"SF Mono", SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace',
                      fontSize: '0.75rem',
                      lineHeight: '1.6',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-all',
                    }}
                  >
                    <pre style={{ margin: 0 }}>{latestExecutionLog || 'No logs yet'}</pre>
                  </Box>
                </Box>
              </Flex>
            </Box>
          </Box>
        </Flex>
      </Box>
    </Page.Main>
  );
};

export { EditCronJobPage };
