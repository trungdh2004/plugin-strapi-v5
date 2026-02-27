import React, { useState } from 'react';
import { useIntl } from 'react-intl';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Dialog,
  Flex,
  SingleSelect,
  SingleSelectOption,
  Typography,
} from '@strapi/design-system';
import { Page, Table, useNotification, useFetchClient } from '@strapi/admin/strapi-admin';
import { Plus, WarningCircle } from '@strapi/icons';

import { PLUGIN_ID } from '../../pluginId';
import { getTrad } from '../../utils';
import { useCategoryApi } from '../../hooks/useCategoryApi';
import { Layout } from '../../components/Layout';
import { MenuRows } from '../../components/MenuRows';

const QUERY_KEY = 'category-index';

export const IndexView = () => {
  const { formatMessage } = useIntl();
  const navigate = useNavigate();
  const { toggleNotification } = useNotification();
  const queryClient = useQueryClient();
  const { getAction, deleteAction } = useCategoryApi();
  const { get: adminGet } = useFetchClient();

  const [locale, setLocale] = useState<any>({
    list: [],
    selected: 'en',
  });

  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; documentId: string | null }>({
    open: false,
    documentId: null,
  });

  const { data, isLoading, refetch } = useQuery({
    queryKey: [QUERY_KEY, locale.selected],
    queryFn: async () => {
      const res = await getAction(undefined, { locale: locale.selected, populate: '*' });
      return res;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (documentId: string) => deleteAction(documentId),
    onSuccess: () => {
      queryClient.invalidateQueries([QUERY_KEY] as any);
      toggleNotification({
        type: 'success',
        message: formatMessage({
          id: getTrad('ui.deleted.category'),
          defaultMessage: 'Category deleted',
        }),
      });
    },
  });

  const tableHeaders = [
    {
      name: 'title',
      label: formatMessage({ id: getTrad('form.label.title'), defaultMessage: 'Category' }),
      sortable: true,
    },
    {
      name: 'items',
      label: formatMessage({ id: getTrad('form.label.items'), defaultMessage: 'Items' }),
      sortable: false,
    },
  ];

  const PrimaryAction = () => (
    <Button
      onClick={() => navigate(`/plugins/${PLUGIN_ID}/create`)}
      startIcon={<Plus />}
      size="L"
      style={{ borderRadius: '8px' }}
    >
      {formatMessage({ id: getTrad('ui.create.category'), defaultMessage: 'Create new category' })}
    </Button>
  );

  return (
    <Layout isLoading={isLoading} title="Categories">
      {/* Header */}
      <Box
        paddingLeft={8}
        paddingRight={8}
        paddingTop={6}
        paddingBottom={6}
        background="neutral0"
        style={{
          borderBottom: '1px solid var(--strapi-neutral-150, #eaeaef)',
        }}
      >
        <Flex justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="alpha" fontWeight="bold" textColor="neutral800">
              {formatMessage({ id: getTrad('plugin.name'), defaultMessage: 'Category' })}
            </Typography>
            <Box paddingTop={1}>
              <Typography variant="epsilon" textColor="neutral500">
                {formatMessage({
                  id: getTrad('index.header.subtitle'),
                  defaultMessage: 'Customize the structure of categories and category items',
                })}
              </Typography>
            </Box>
          </Box>
          <PrimaryAction />
        </Flex>
      </Box>

      {/* Content */}
      <Box paddingLeft={8} paddingRight={8} paddingTop={6}>
        <Box paddingBottom={10}>
          {data?.data?.length ? (
            <Box
              background="neutral0"
              hasRadius
              shadow="tableShadow"
              style={{
                borderRadius: '12px',
                border: '1px solid var(--strapi-neutral-150, #eaeaef)',
                overflow: 'hidden',
              }}
            >
              <Table.Root isLoading={isLoading} headers={tableHeaders} rows={data.data}>
                <Table.Content>
                  <Table.Head>
                    {tableHeaders.map((header) => (
                      <Table.HeaderCell key={header.name} label={header.label} name={header.name} />
                    ))}
                  </Table.Head>
                  <Table.Body>
                    <MenuRows
                      data={data.data}
                      onClickClone={(docId: string) =>
                        navigate(`/plugins/${PLUGIN_ID}/clone/${docId}`)
                      }
                      onClickEdit={(docId: string) =>
                        navigate(`/plugins/${PLUGIN_ID}/edit/${docId}`)
                      }
                      onClickDelete={(docId: string) =>
                        setDeleteConfirm({ open: true, documentId: docId })
                      }
                    />
                  </Table.Body>
                </Table.Content>
              </Table.Root>
            </Box>
          ) : (
            <Box
              background="neutral0"
              hasRadius
              padding={10}
              style={{
                borderRadius: '12px',
                border: '1px dashed var(--strapi-neutral-300, #dcdce4)',
                textAlign: 'center',
              }}
            >
              <Flex direction="column" gap={4} alignItems="center">
                <Box background="primary100" hasRadius padding={4} style={{ borderRadius: '16px' }}>
                  <Plus
                    style={{ width: 32, height: 32, color: 'var(--strapi-primary-600, #4945ff)' }}
                  />
                </Box>
                <Box>
                  <Typography variant="delta" textColor="neutral800">
                    {formatMessage({
                      id: getTrad('index.empty.title'),
                      defaultMessage: 'No categories yet',
                    })}
                  </Typography>
                  <Box paddingTop={1}>
                    <Typography variant="pi" textColor="neutral500">
                      {formatMessage({
                        id: getTrad('index.empty.description'),
                        defaultMessage: 'Create your first category to organize your content',
                      })}
                    </Typography>
                  </Box>
                </Box>
                <PrimaryAction />
              </Flex>
            </Box>
          )}
        </Box>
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
              id: getTrad('ui.delete.confirm.title'),
              defaultMessage: 'Confirm deletion',
            })}
          </Dialog.Header>
          <Dialog.Body icon={<WarningCircle />}>
            {formatMessage({
              id: getTrad('ui.delete.confirm.body'),
              defaultMessage:
                'Are you sure you want to delete this category? This action cannot be undone.',
            })}
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.Cancel>
              <Button fullWidth variant="tertiary">
                {formatMessage({
                  id: getTrad('ui.delete.confirm.cancel'),
                  defaultMessage: 'Cancel',
                })}
              </Button>
            </Dialog.Cancel>
            <Dialog.Action>
              <Button
                fullWidth
                variant="danger-light"
                onClick={() => {
                  if (deleteConfirm.documentId) {
                    deleteMutation.mutate(deleteConfirm.documentId);
                  }
                  setDeleteConfirm({ open: false, documentId: null });
                }}
              >
                {formatMessage({
                  id: getTrad('ui.delete.confirm.confirm'),
                  defaultMessage: 'Delete',
                })}
              </Button>
            </Dialog.Action>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Root>
    </Layout>
  );
};

export default IndexView;
