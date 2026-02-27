import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Flex, Typography } from '@strapi/design-system';
import { Page } from '@strapi/strapi/admin';
import { Plus, Rocket } from '@strapi/icons';

import { PLUGIN_ID } from '../pluginId';
import { useCronApi } from '../hooks/useCronApi';
import { CronJobsList } from '../components/CronJobsList';

const HomePage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [cronJobs, setCronJobs] = useState<any[]>([]);
  const [checkedItems, setCheckedItems] = useState<{ id: string; status: boolean }[]>([]);
  const navigate = useNavigate();
  const { getAllCronJobs, runManually } = useCronApi();

  const disableRunMnl = checkedItems.filter((item) => item.status).length === 0;

  const fetchCronJobs = useCallback(async () => {
    try {
      const data = await getAllCronJobs();
      setCronJobs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCronJobs();
  }, [fetchCronJobs]);

  const handleRunMnl = async () => {
    setIsLoading(true);
    try {
      await runManually(checkedItems.filter((item) => item.status).map((item) => item.id));
      await fetchCronJobs();
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <Page.Loading />;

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
          <Flex justifyContent="space-between" alignItems="center">
            <Typography variant="alpha" tag="h1">
              Cron Jobs
            </Typography>
            <Flex gap={2}>
              <Button
                variant="secondary"
                startIcon={<Rocket />}
                disabled={disableRunMnl}
                onClick={handleRunMnl}
              >
                Run Manually
              </Button>
              <Button
                startIcon={<Plus />}
                onClick={() => navigate(`/plugins/${PLUGIN_ID}/cron-jobs/create`)}
              >
                Add new cron job
              </Button>
            </Flex>
          </Flex>
        </Box>

        <Box padding={10} background="neutral100">
          {cronJobs.length === 0 ? (
            <Page.NoData />
          ) : (
            <CronJobsList
              cronJobs={cronJobs}
              fetchCronJobs={fetchCronJobs}
              checkedItems={checkedItems}
              setCheckedItems={setCheckedItems}
            />
          )}
        </Box>
      </Box>
    </Page.Main>
  );
};

export { HomePage };
