import { useRef } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Field,
  Flex,
  Grid,
  Textarea,
  Typography,
} from '@strapi/design-system';
import { Formik, Form } from 'formik';
import { ArrowLeft, Check } from '@strapi/icons';
import { useIntl } from 'react-intl';
import { Link } from 'react-router-dom';
import { Page } from '@strapi/strapi/admin';
import { usePlugins } from '../hooks/usePlugin';
import ActionsManager from '../components/ActionsManager';
import { initForm } from '../constants/initForm';
import { PLUGIN_ID } from '../pluginId';

interface DetailFeatureProps {
  init: typeof initForm | any;
  onSubmit: (values: any) => Promise<void>;
  isLoading: boolean;
  isLoadingMute: boolean;
}

const DetailFeature = ({ init, onSubmit, isLoading, isLoadingMute }: DetailFeatureProps) => {
  const { formatMessage } = useIntl();
  const { isLoading: isLoadingPlugins, routes, permissions } = usePlugins();
  const permissionsRef = useRef<HTMLDivElement>(null);

  if (isLoading) {
    return <Page.Loading />;
  }

  return (
    <Page.Main background="neutral100" style={{ minHeight: '100vh' }}>
      <Formik initialValues={init || initForm} onSubmit={onSubmit} enableReinitialize>
        {({ handleSubmit, values, handleChange, setFieldValue, errors }) => (
          <Form noValidate onSubmit={handleSubmit}>
            <Box padding={8} background="neutral100">
              {/* Header */}
              <Box
                paddingBottom={6}
                style={{
                  position: 'sticky',
                  top: 0,
                  zIndex: 10,
                  background: 'var(--strapi-neutral-100, #f6f6f9)',
                  paddingTop: '8px',
                }}
              >
                <Box paddingBottom={2}>
                  <Link
                    to={`/plugins/${PLUGIN_ID}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      textDecoration: 'none',
                      color: 'inherit',
                    }}
                  >
                    <ArrowLeft style={{ width: 10, height: 10 }} />
                    <Typography variant="pi" textColor="primary600" fontWeight="semiBold">
                      {formatMessage({
                        id: 'global.back',
                        defaultMessage: 'Go back',
                      })}
                    </Typography>
                  </Link>
                </Box>
                <Flex justifyContent="space-between" alignItems="center">
                  <Typography variant="alpha" tag="h1" fontWeight="bold" textColor="neutral800">
                    {values.name ||
                      formatMessage({
                        id: 'group-per.new.feature',
                        defaultMessage: 'New Feature',
                      })}
                  </Typography>
                  {!isLoading && (
                    <Button
                      type="submit"
                      loading={isLoadingMute}
                      startIcon={<Check />}
                      size="L"
                      style={{ borderRadius: '8px' }}
                    >
                      {formatMessage({
                        id: 'global.save',
                        defaultMessage: 'Save',
                      })}
                    </Button>
                  )}
                </Flex>
              </Box>

              {/* Base Settings Section */}
              <Box
                background="neutral0"
                hasRadius
                shadow="tableShadow"
                padding={6}
                style={{
                  borderRadius: '12px',
                  border: '1px solid var(--strapi-neutral-150, #eaeaef)',
                }}
              >
                <Flex direction="column" alignItems="stretch" gap={4}>
                  {/* Section Title */}
                  <Flex gap={3} alignItems="center" paddingBottom={2}>
                    <Box
                      style={{
                        width: '4px',
                        height: '20px',
                        borderRadius: '4px',
                        background: 'var(--strapi-primary-600, #4945ff)',
                      }}
                    />
                    <Typography variant="delta" fontWeight="bold" textColor="neutral800">
                      {formatMessage({
                        id: 'group-per.base.settings',
                        defaultMessage: 'Base Settings',
                      })}
                    </Typography>
                  </Flex>

                  <Grid.Root gap={4}>
                    <Grid.Item col={6} s={12} direction="column" alignItems="stretch">
                      <Field.Root
                        error={
                          errors?.name
                            ? formatMessage({
                                id: 'group-per.name.required',
                                defaultMessage: 'Name is required',
                              })
                            : undefined
                        }
                        required
                      >
                        <Field.Label>
                          {formatMessage({
                            id: 'global.name',
                            defaultMessage: 'Name',
                          })}
                        </Field.Label>
                        <Field.Input
                          name="name"
                          value={values.name || ''}
                          onChange={handleChange}
                          placeholder={formatMessage({
                            id: 'group-per.name.placeholder',
                            defaultMessage: 'e.g. Premium Features, Admin Access...',
                          })}
                        />
                        <Field.Error />
                      </Field.Root>

                      <Box marginTop={4}>
                        <Checkbox
                          checked={values.is_owner}
                          onCheckedChange={(checked: boolean) => {
                            setFieldValue('is_owner', checked);
                          }}
                        >
                          <Typography variant="omega" textColor="neutral800">
                            Is Owner
                          </Typography>
                        </Checkbox>
                      </Box>
                    </Grid.Item>
                    <Grid.Item col={6} s={12} direction="column" alignItems="stretch">
                      <Field.Root>
                        <Field.Label>
                          {formatMessage({
                            id: 'global.description',
                            defaultMessage: 'Description',
                          })}
                        </Field.Label>
                        <Textarea
                          name="description"
                          value={values.description || ''}
                          onChange={handleChange}
                          placeholder={formatMessage({
                            id: 'group-per.description.placeholder',
                            defaultMessage: 'Describe what this feature group does...',
                          })}
                        />
                      </Field.Root>
                    </Grid.Item>
                  </Grid.Root>
                </Flex>
              </Box>

              {/* Permissions */}
              {!isLoadingPlugins && (
                <ActionsManager ref={permissionsRef} permissions={permissions} routes={routes} />
              )}
            </Box>
          </Form>
        )}
      </Formik>
    </Page.Main>
  );
};

export default DetailFeature;
