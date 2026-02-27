import { useState } from 'react';
import { Box, Button, Flex, Typography } from '@strapi/design-system';
import { Check, Trash } from '@strapi/icons';
import { Formik, Form } from 'formik';
import { useIntl } from 'react-intl';
import { Page, useNotification } from '@strapi/strapi/admin';
import { usePlugins, useRoles } from '../hooks/usePlugin';
import useRolePermissionApi from '../hooks/useRolePermissionApi';
import { initForm, createRoleSchema } from '../constants/initForm';
import RoleSelect from '../components/RoleSelect';
import UsersPermissions from '../components/UsersPermissions';

const HomePage = () => {
  const { formatMessage } = useIntl();
  const { toggleNotification } = useNotification();
  const { isLoading: isLoadingPlugins, routes, permissions } = usePlugins();
  const { isLoading: isLoadingRoles, data: roles } = useRoles();
  const { postRolePermission } = useRolePermissionApi();
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isLoadingPlugins || isLoadingRoles) {
    return <Page.Loading />;
  }

  return (
    <Page.Main>
      <Formik
        initialValues={initForm}
        onSubmit={async (values, actions) => {
          try {
            setIsSubmitting(true);
            await postRolePermission({
              roles: values.roles,
              permissions: values.permissions,
            });
            toggleNotification({
              type: 'success',
              message: 'Permissions updated successfully',
            });
            actions.resetForm();
          } catch (error: any) {
            toggleNotification({
              type: 'danger',
              message: error?.response?.data?.error?.message || 'Failed to update permissions',
            });
          } finally {
            setIsSubmitting(false);
          }
        }}
        enableReinitialize
        validationSchema={createRoleSchema}
      >
        {({ handleSubmit, resetForm }) => (
          <Form noValidate onSubmit={handleSubmit}>
            <Box padding={8} background="neutral100">
              {/* Header */}
              <Flex justifyContent="space-between" alignItems="center" paddingBottom={6}>
                <Box>
                  <Typography variant="alpha" tag="h1">
                    {formatMessage({
                      id: 'role-per.page.title',
                      defaultMessage: 'Role Permissions',
                    })}
                  </Typography>
                  <Typography variant="epsilon" textColor="neutral600">
                    {formatMessage({
                      id: 'role-per.page.subtitle',
                      defaultMessage: 'Assign API permissions to multiple roles at once',
                    })}
                  </Typography>
                </Box>
                <Flex gap={2}>
                  <Button
                    variant="danger-light"
                    onClick={() => resetForm()}
                    startIcon={<Trash />}
                    disabled={isSubmitting}
                  >
                    {formatMessage({
                      id: 'role-per.button.reset',
                      defaultMessage: 'Reset',
                    })}
                  </Button>
                  <Button type="submit" loading={isSubmitting} startIcon={<Check />}>
                    {formatMessage({
                      id: 'role-per.button.save',
                      defaultMessage: 'Save permissions',
                    })}
                  </Button>
                </Flex>
              </Flex>

              {/* Role Select */}
              <Box
                background="neutral0"
                hasRadius
                shadow="filterShadow"
                padding={6}
                marginBottom={4}
              >
                <Typography variant="delta" tag="h2" paddingBottom={4}>
                  {formatMessage({
                    id: 'role-per.section.selectRoles',
                    defaultMessage: 'Select Roles',
                  })}
                </Typography>
                <RoleSelect data={roles || []} isLoading={isLoadingRoles} />
              </Box>

              {/* Permissions */}
              <UsersPermissions permissions={permissions} routes={routes} />
            </Box>
          </Form>
        )}
      </Formik>
    </Page.Main>
  );
};

export { HomePage };
