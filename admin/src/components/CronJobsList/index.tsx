import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Flex,
  IconButton,
  Badge,
  Switch,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Typography,
  VisuallyHidden,
  Checkbox,
  Dialog,
} from '@strapi/design-system';
import { Pencil, Trash, Plus, CaretDown } from '@strapi/icons';

import { PLUGIN_ID } from '../../pluginId';
import { useCronApi } from '../../hooks/useCronApi';
import { formatDate, formatDateTime } from '../../utils/date';

interface CronJobsListProps {
  cronJobs: any[];
  fetchCronJobs: () => Promise<void>;
  checkedItems: { id: string; status: boolean }[];
  setCheckedItems: (items: { id: string; status: boolean }[]) => void;
}

export const CronJobsList = ({
  cronJobs,
  fetchCronJobs,
  setCheckedItems,
  checkedItems,
}: CronJobsListProps) => {
  const navigate = useNavigate();
  const { activateCronJob, deactivateCronJob, deleteCronJob } = useCronApi();

  const allChecked = checkedItems.length > 0 && checkedItems.every((item) => item.status);
  const isIndeterminate = checkedItems.some((item) => item.status) && !allChecked;

  useEffect(() => {
    setCheckedItems(
      cronJobs.map((item) => ({
        id: item.documentId,
        status: false,
      }))
    );
  }, [cronJobs]);

  async function handleSwitchChange(cronJob: any) {
    const isActive = !!cronJob.isActive;
    const message = isActive
      ? 'This action will deactivate the cron job and reset its iterations count'
      : 'This action will activate the cron job';
    const confirmation = confirm(message);
    if (!confirmation) return;

    await (isActive ? deactivateCronJob(cronJob.documentId) : activateCronJob(cronJob.documentId));
    fetchCronJobs();
  }

  async function handleDeleteBtnClick(cronJob: any) {
    const confirmation = confirm('This action will delete: ' + cronJob.name);
    if (!confirmation) return;

    await deleteCronJob(cronJob.documentId);
    fetchCronJobs();
  }

  return (
    <Box marginBottom={8}>
      <Table
        rowCount={cronJobs.length}
        colCount={10}
        footer={
          <Flex justifyContent="center" padding={4}>
            <Button
              variant="secondary"
              startIcon={<Plus />}
              onClick={() => navigate(`/plugins/${PLUGIN_ID}/cron-jobs/create`)}
            >
              Add new cron job
            </Button>
          </Flex>
        }
      >
        <Thead>
          <Tr>
            <Th>
              <Checkbox
                aria-label="Select all"
                checked={isIndeterminate ? 'indeterminate' : allChecked}
                onCheckedChange={(val: boolean) =>
                  setCheckedItems(
                    checkedItems.map((item) => ({
                      ...item,
                      status: val,
                    }))
                  )
                }
              />
            </Th>
            <Th>
              <Typography variant="sigma">ID</Typography>
            </Th>
            <Th>
              <Typography variant="sigma">Name</Typography>
            </Th>
            <Th>
              <Typography variant="sigma">Schedule</Typography>
            </Th>
            <Th>
              <Typography variant="sigma">Iterations</Typography>
            </Th>
            <Th>
              <Typography variant="sigma">Start Date</Typography>
            </Th>
            <Th>
              <Typography variant="sigma">End Date</Typography>
            </Th>
            <Th>
              <Typography variant="sigma">Status</Typography>
            </Th>
            <Th>
              <Typography variant="sigma">Last Run</Typography>
            </Th>
            <Th>
              <VisuallyHidden>Actions</VisuallyHidden>
            </Th>
          </Tr>
        </Thead>
        <Tbody>
          {cronJobs.map((cronJob, idx) => (
            <Tr key={cronJob.documentId}>
              <Td>
                <Checkbox
                  aria-label={`Select ${cronJob.name}`}
                  checked={checkedItems[idx]?.status ?? false}
                  onCheckedChange={(val: boolean) => {
                    setCheckedItems(
                      checkedItems.map((item, i) => {
                        if (idx === i) return { ...item, status: val };
                        return item;
                      })
                    );
                  }}
                />
              </Td>
              <Td>
                <Typography textColor="neutral800">{cronJob.id}</Typography>
              </Td>
              <Td>
                <Typography
                  textColor="primary700"
                  style={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/plugins/${PLUGIN_ID}/cron-jobs/${cronJob.documentId}`)}
                >
                  {cronJob.name}
                </Typography>
              </Td>
              <Td>
                <Typography textColor="neutral800">{cronJob.schedule}</Typography>
              </Td>
              <Td>
                <Typography textColor="neutral800">
                  {cronJob.iterationsLimit === -1 ? '∞' : cronJob.iterationsLimit}
                </Typography>
              </Td>
              <Td>
                <Typography textColor="neutral800">
                  {formatDate(cronJob.startDate) || '—'}
                </Typography>
              </Td>
              <Td>
                <Typography textColor="neutral800">{formatDate(cronJob.endDate) || '—'}</Typography>
              </Td>
              <Td>
                <Typography textColor="neutral800">{cronJob.status || '—'}</Typography>
              </Td>
              <Td>
                <Typography textColor="neutral800">
                  {cronJob.lastRun ? formatDateTime(cronJob.lastRun) : '—'}
                </Typography>
              </Td>
              <Td>
                <Flex justifyContent="space-between" alignItems="center">
                  <Box style={{ width: '80px' }}>
                    <Flex justifyContent="center">
                      {cronJob.isActive ? <Badge active>Active</Badge> : <Badge>Inactive</Badge>}
                    </Flex>
                  </Box>
                  <Flex gap={1} alignItems="center">
                    <IconButton
                      label="Edit"
                      variant="ghost"
                      onClick={() =>
                        navigate(`/plugins/${PLUGIN_ID}/cron-jobs/edit/${cronJob.documentId}`)
                      }
                    >
                      <Pencil />
                    </IconButton>
                    <IconButton
                      label="Delete"
                      variant="ghost"
                      onClick={() => handleDeleteBtnClick(cronJob)}
                    >
                      <Trash />
                    </IconButton>
                    <Switch
                      onLabel="Active"
                      offLabel="Inactive"
                      checked={!!cronJob.isActive}
                      onCheckedChange={() => handleSwitchChange(cronJob)}
                    />
                  </Flex>
                </Flex>
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  );
};
