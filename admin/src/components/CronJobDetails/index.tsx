import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Divider, Flex, Grid, Typography } from '@strapi/design-system';
import { Page } from '@strapi/strapi/admin';

import { useCronApi } from '../../hooks/useCronApi';
import { formatDate } from '../../utils/date';

export const CronJobDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [cronJob, setCronJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { getCronJob } = useCronApi();

  useEffect(() => {
    if (!id) return;
    getCronJob(id)
      .then((data) => setCronJob(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Page.Loading />;
  if (!cronJob) return <Page.Error />;

  const executionLog = Array.isArray(cronJob.latestExecutionLog)
    ? cronJob.latestExecutionLog.join('\n')
    : (cronJob.latestExecutionLog ?? '');

  const iterations =
    cronJob.iterationsLimit === -1
      ? '∞'
      : `${cronJob.iterationsCount} / ${cronJob.iterationsLimit}`;

  const PropRow = ({ name, value }: { name: string; value: string }) => (
    <>
      <Grid.Item col={2} direction="column" alignItems="stretch">
        <Box>
          <Typography variant="epsilon">{name}</Typography>
        </Box>
      </Grid.Item>
      <Grid.Item col={4} direction="column" alignItems="stretch">
        <Box>
          <Typography variant="epsilon">{value}</Typography>
        </Box>
      </Grid.Item>
      <Grid.Item col={6} direction="column" alignItems="stretch">
        <Box paddingTop={3} paddingBottom={3}>
          <Divider />
        </Box>
      </Grid.Item>
    </>
  );

  return (
    <Page.Main>
      <Box
        paddingLeft={10}
        paddingRight={10}
        paddingTop={6}
        paddingBottom={6}
        background="neutral0"
      >
        <Typography variant="alpha" tag="h1">
          {cronJob.name || ''}
        </Typography>
      </Box>
      <Box padding={10} background="neutral100">
        <Box padding={8} marginBottom={8} background="neutral0" shadow="tableShadow" hasRadius>
          <Grid.Root gap={1}>
            <PropRow name="Active" value={cronJob.isActive ? 'Yes' : 'No'} />
            <PropRow name="Schedule" value={cronJob.schedule} />
            <PropRow name="Start date" value={formatDate(cronJob.startDate) || '—'} />
            <PropRow name="End date" value={formatDate(cronJob.endDate) || '—'} />
            <PropRow name="Iterations" value={iterations} />

            <Grid.Item col={6} direction="column" alignItems="stretch">
              <Box paddingTop={6} paddingBottom={2}>
                <Typography variant="epsilon">Latest execution log</Typography>
              </Box>
              <Box
                padding={4}
                background="neutral150"
                hasRadius
                style={{
                  fontFamily: 'monospace',
                  fontSize: '0.8rem',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-all',
                  maxHeight: '400px',
                  overflow: 'auto',
                }}
              >
                <pre style={{ margin: 0 }}>{executionLog || 'No logs yet'}</pre>
              </Box>
            </Grid.Item>
          </Grid.Root>
        </Box>
      </Box>
    </Page.Main>
  );
};
