import { useState } from 'react';
import { Box, Button, Dialog, Flex, Table, Th, Thead, Tr, Typography } from '@strapi/design-system';
import { Plus, WarningCircle } from '@strapi/icons';
import { Page, useNotification } from '@strapi/strapi/admin';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useIntl } from 'react-intl';
import { useNavigate, useSearchParams } from 'react-router-dom';
import useFeatureApi from '../hooks/useFeatureApi';
import FeatureTableBody from '../components/FeatureTableBody';
import { PLUGIN_ID } from '../pluginId';
import { getTranslation } from '../utils/getTranslation';

const QUERY_KEY = 'group-per-features';

const HomePage = () => {
  const { formatMessage } = useIntl();
  const { toggleNotification } = useNotification();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { listFeatures, deleteFeature, updateActive } = useFeatureApi();
  const [searchParams] = useSearchParams();

  const page = parseInt(searchParams.get('page') || '1', 10);

  const [deleteConfirm, setDeleteConfirm] = useState<{
    open: boolean;
    documentId: string | null;
  }>({
    open: false,
    documentId: null,
  });
  const [isConfirmButtonLoading, setIsConfirmButtonLoading] = useState(false);

  const { data, isLoading, isFetching } = useQuery({
    queryKey: [QUERY_KEY, page],
    queryFn: () => listFeatures(page, 10),
  });

  const datas = data?.data ?? [];
  const pagi = data?.meta ?? { page: 1, pageSize: 10, pageCount: 1, total: 0 };

  const deleteMutation = useMutation({
    mutationFn: (documentId: string) => deleteFeature(documentId),
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });

  const handleUpdateActive = async (documentId: string, isActive: boolean) => {
    try {
      await updateActive(documentId, isActive);
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    } catch {
      toggleNotification({
        type: 'danger',
        message: 'Failed to update active status',
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteConfirm.documentId) return;
    setIsConfirmButtonLoading(true);
    await deleteMutation.mutateAsync(deleteConfirm.documentId);
    setDeleteConfirm({ open: false, documentId: null });
    setIsConfirmButtonLoading(false);
  };

  const loading = isLoading || isFetching;

  return (
    <Page.Main
      aria-busy={loading}
      background="neutral100"
      style={{
        minHeight: '100vh',
      }}
    >
      <Box padding={8} background="neutral100">
        {/* Header */}
        <Flex justifyContent="space-between" alignItems="center" paddingBottom={6}>
          <Box>
            <Typography variant="alpha" tag="h1">
              {formatMessage({
                id: 'group-per.page.title',
                defaultMessage: 'Modules & Features Permissions',
              })}
            </Typography>
            <Typography variant="epsilon" textColor="neutral600">
              {formatMessage({
                id: 'group-per.page.subtitle',
                defaultMessage: 'Feature Permissions',
              })}
            </Typography>
          </Box>
          <Button
            onClick={() => navigate(`/plugins/${PLUGIN_ID}/create`)}
            startIcon={<Plus />}
            size="S"
          >
            {formatMessage({
              id: getTranslation('List.button.roles'),
              defaultMessage: 'Add new feature',
            })}
          </Button>
        </Flex>

        {/* Content */}
        {loading && <Page.Loading />}

        {!loading && datas.length > 0 && (
          <Box>
            <Table colCount={6} rowCount={datas.length}>
              <Thead>
                <Tr>
                  <Th>
                    <Typography variant="sigma" textColor="neutral600">
                      {formatMessage({ id: 'global.name', defaultMessage: 'Name' })}
                    </Typography>
                  </Th>
                  <Th>
                    <Typography variant="sigma" textColor="neutral600">
                      {formatMessage({
                        id: 'global.description',
                        defaultMessage: 'Description',
                      })}
                    </Typography>
                  </Th>
                  <Th>
                    <Typography variant="sigma" textColor="neutral600">
                      {formatMessage({ id: 'global.isOwner', defaultMessage: 'Owner' })}
                    </Typography>
                  </Th>
                  <Th>
                    <Typography variant="sigma" textColor="neutral600">
                      {formatMessage({ id: 'global.actions', defaultMessage: 'Actions' })}
                    </Typography>
                  </Th>
                  <Th>
                    <Typography variant="sigma" textColor="neutral600">
                      {formatMessage({ id: 'global.active', defaultMessage: 'Active' })}
                    </Typography>
                  </Th>
                  <Th>
                    <Typography variant="sigma" textColor="neutral600" />
                  </Th>
                </Tr>
              </Thead>
              <FeatureTableBody
                sortedRoles={datas}
                setRoleToDelete={(id: string) => setDeleteConfirm({ open: true, documentId: id })}
                onDelete={[
                  deleteConfirm.open,
                  (val: boolean) => setDeleteConfirm((prev) => ({ ...prev, open: val })),
                ]}
                handleUpdateActive={handleUpdateActive}
              />
            </Table>

            {/* Pagination */}
            {pagi.pageCount > 1 && (
              <Box marginTop={4}>
                <Flex justifyContent="center" gap={2}>
                  {Array.from({ length: pagi.pageCount }, (_, i) => i + 1).map((pageNum) => (
                    <Button
                      key={pageNum}
                      variant={pageNum === pagi.page ? 'default' : 'tertiary'}
                      onClick={() => navigate(`/plugins/${PLUGIN_ID}?page=${pageNum}`)}
                      size="S"
                    >
                      {pageNum}
                    </Button>
                  ))}
                </Flex>
              </Box>
            )}
          </Box>
        )}

        {!loading && datas.length === 0 && (
          <Box
            padding={10}
            background="neutral0"
            hasRadius
            style={{
              borderRadius: '12px',
              border: '1px dashed var(--strapi-neutral-300, #dcdce4)',
              textAlign: 'center',
            }}
          >
            <Typography variant="delta" textColor="neutral600">
              {formatMessage({
                id: getTranslation('Roles.empty'),
                defaultMessage: "You don't have any feature yet.",
              })}
            </Typography>
          </Box>
        )}
      </Box>

      {/* Delete Confirmation Dialog */}
      <Dialog.Root
        open={deleteConfirm.open}
        onOpenChange={(open: boolean) => {
          if (!open) setDeleteConfirm({ open: false, documentId: null });
        }}
      >
        <Dialog.Content>
          <Dialog.Header>
            {formatMessage({
              id: 'group-per.delete.confirm.title',
              defaultMessage: 'Confirm deletion',
            })}
          </Dialog.Header>
          <Dialog.Body icon={<WarningCircle />}>
            {formatMessage({
              id: 'group-per.delete.confirm.body',
              defaultMessage:
                'Are you sure you want to delete this feature? This action cannot be undone.',
            })}
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.Cancel>
              <Button fullWidth variant="tertiary">
                {formatMessage({
                  id: 'group-per.delete.confirm.cancel',
                  defaultMessage: 'Cancel',
                })}
              </Button>
            </Dialog.Cancel>
            <Dialog.Action>
              <Button
                fullWidth
                variant="danger-light"
                loading={isConfirmButtonLoading}
                onClick={handleConfirmDelete}
              >
                {formatMessage({
                  id: 'group-per.delete.confirm.confirm',
                  defaultMessage: 'Delete',
                })}
              </Button>
            </Dialog.Action>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Root>
    </Page.Main>
  );
};

export { HomePage };
