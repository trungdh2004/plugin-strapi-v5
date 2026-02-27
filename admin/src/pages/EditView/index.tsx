import React, { useMemo } from 'react';
import { useIntl } from 'react-intl';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Formik, Form } from 'formik';
import get from 'lodash/get';
import pick from 'lodash/pick';
import uniq from 'lodash/uniq';
import { NavLink } from 'react-router-dom';
import { Box, Button, Flex, Typography } from '@strapi/design-system';
import { useNotification, Page } from '@strapi/admin/strapi-admin';
import { ArrowLeft, Check } from '@strapi/icons';

import { PLUGIN_ID } from '../../pluginId';
import { getTrad, sanitizeFormData, transformResponse } from '../../utils';
import { useCategoryApi, usePluginConfig } from '../../hooks';
import { FormLayout, Layout, MenuDataProvider, MenuItemsManager, Section } from '../../components';
import formLayout from './formLayout';
import formSchema from './formSchema';

const defaultValues = {
  title: '',
  slug: '',
  items: [],
};

export const EditView = () => {
  const { id } = useParams<{ id: string }>();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { formatMessage } = useIntl();
  const { toggleNotification } = useNotification();
  const queryClient = useQueryClient();
  const { getAction, postAction, putAction } = useCategoryApi();
  const { config, schema, isLoading: isConfigLoading } = usePluginConfig();

  const isCreating = !id;
  const isCloning = pathname.includes('/clone/');
  const locale = 'en'; // Should ideally come from i18n context or state

  const queryKey = isCreating ? ['category', 'create'] : ['category', 'edit', id];

  const {
    data,
    isLoading: isDataLoading,
    status,
  } = useQuery({
    queryKey,
    queryFn: async () => {
      if (isCreating) return defaultValues;
      const res = await getAction(id, { populate: ['items', 'items.parent'] });
      return transformResponse(res);
    },
    enabled: !isConfigLoading,
  });

  const submitMutation = useMutation({
    mutationFn: async (body: any) => {
      if (isCreating || isCloning) {
        return postAction(body);
      }
      return putAction(id!, body);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['category-index'] as any);
      toggleNotification({
        type: 'success',
        message: formatMessage({
          id: getTrad('ui.saved'),
          defaultMessage: 'Category saved successfully',
        }),
      });
      if (isCreating || isCloning) {
        navigate(`/plugins/${PLUGIN_ID}`);
      }
    },
  });

  /**
   * Serialize items for the API.
   * - Strapi v5 uses `documentId` exclusively (no `id`)
   * - New items have `documentId: "create-xxx"` (server detects the "create" prefix)
   * - Parent references use `{ documentId: "..." }`
   * - Strips client-only fields like `children`
   */
  const serializeItemsForApi = (items: any[]) => {
    return items.map((item: any) => ({
      documentId: item.documentId,
      title: item.title,
      url: item.url,
      order: item.order,
      parent: item.parent?.documentId ? { documentId: item.parent.documentId } : null,
    }));
  };

  const onSubmit = async (values: any) => {
    try {
      const sanitizedMenuData = sanitizeFormData(values, data, formLayout.menu, isCloning);
      const serializedItems = serializeItemsForApi(values.items || []);

      await submitMutation.mutateAsync({
        data: {
          ...pick(sanitizedMenuData, ['title', 'slug']),
          items: serializedItems,
          locale,
        },
      });
    } catch (err: any) {
      const errorResponse = err?.response?.data;
      const errorMessage =
        errorResponse?.error?.message ||
        errorResponse?.message ||
        (typeof errorResponse === 'string' ? errorResponse : null);

      toggleNotification({
        type: 'danger',
        message:
          errorMessage ||
          formatMessage({ id: getTrad('ui.error'), defaultMessage: 'An error occurred' }),
      });
    }
  };

  const headerTitle = isCreating
    ? formatMessage({ id: getTrad('create.header.title'), defaultMessage: 'Create Category' })
    : isCloning
      ? formatMessage({ id: getTrad('clone.header.title'), defaultMessage: 'Clone Category' })
      : formatMessage({ id: getTrad('edit.header.title'), defaultMessage: 'Edit Category' });

  if (isConfigLoading || isDataLoading) {
    return <Page.Loading />;
  }

  return (
    <Layout isLoading={false} title={headerTitle}>
      <Formik
        initialValues={data || defaultValues}
        onSubmit={onSubmit}
        validationSchema={formSchema}
        enableReinitialize
      >
        {({ dirty, isSubmitting, handleSubmit }) => (
          <Form onSubmit={handleSubmit}>
            <MenuDataProvider isCreating={isCreating} menu={data}>
              {/* Header */}
              <Box
                paddingLeft={8}
                paddingRight={8}
                paddingTop={6}
                paddingBottom={6}
                background="neutral0"
                style={{
                  borderBottom: '1px solid var(--strapi-neutral-150, #eaeaef)',
                  position: 'sticky',
                  top: 0,
                  zIndex: 10,
                }}
              >
                <Flex justifyContent="space-between" alignItems="center">
                  <Flex direction="column" alignItems="flex-start" gap={1}>
                    <NavLink to={`/plugins/${PLUGIN_ID}`} style={{ textDecoration: 'none' }}>
                      <Flex gap={2} alignItems="center" style={{ marginBottom: '4px' }}>
                        <ArrowLeft style={{ width: 10, height: 10 }} />
                        <Typography variant="pi" textColor="primary600" fontWeight="semiBold">
                          {formatMessage({ id: getTrad('ui.goBack'), defaultMessage: 'Go back' })}
                        </Typography>
                      </Flex>
                    </NavLink>
                    <Typography variant="alpha" fontWeight="bold" textColor="neutral800">
                      {headerTitle}
                    </Typography>
                  </Flex>
                  <Button
                    type="submit"
                    disabled={!dirty || isSubmitting}
                    loading={isSubmitting}
                    startIcon={<Check />}
                    onClick={handleSubmit as any}
                    size="L"
                    style={{ borderRadius: '8px' }}
                  >
                    {formatMessage({ id: getTrad('ui.save'), defaultMessage: 'Save' })}
                  </Button>
                </Flex>
              </Box>

              {/* Content */}
              <Box paddingLeft={8} paddingRight={8} paddingTop={6} paddingBottom={8}>
                <Flex direction="column" alignItems="stretch" gap={6}>
                  <Section
                    title={formatMessage({
                      id: getTrad('edit.section.base'),
                      defaultMessage: 'Base Settings',
                    })}
                  >
                    <FormLayout fields={formLayout.menu} />
                  </Section>
                  <MenuItemsManager fields={formLayout.menuItem} />
                </Flex>
              </Box>
            </MenuDataProvider>
          </Form>
        )}
      </Formik>
    </Layout>
  );
};

export default EditView;
