import { useMemo } from 'react';
import { Box, Flex, Typography } from '@strapi/design-system';
import { useIntl } from 'react-intl';
import { useFormikContext } from 'formik';
import { useUsersPermissions } from '../../contexts/PermissionsProvider';
import formatPluginName from '../../utils/formatPluginName';
import PermissionRow from './PermissionRow';

const Permissions = () => {
  const { listPermissions } = useUsersPermissions();
  const { formatMessage } = useIntl();
  const { errors } = useFormikContext<{ permissions: string[] }>();

  const sortedNames = useMemo(() => Object.keys(listPermissions).sort(), [listPermissions]);

  return (
    <Box>
      {(errors as any).permissions && (
        <Box padding={2}>
          <Typography textColor="danger600" fontWeight="bold">
            {(errors as any).permissions}
          </Typography>
        </Box>
      )}
      <Box>
        <Flex direction="column" alignItems="stretch" gap={4} padding={2}>
          {sortedNames.map((name) => (
            <Box
              key={name}
              background="neutral0"
              hasRadius
              shadow="filterShadow"
              borderColor="neutral200"
            >
              <Box padding={4}>
                <Typography fontWeight="bold" variant="delta">
                  {formatPluginName(name)}
                </Typography>
                <br />
                <Typography variant="pi" textColor="neutral600">
                  {formatMessage(
                    {
                      id: 'users-permissions.Plugin.permissions.plugins.description',
                      defaultMessage: 'Define all allowed actions for the {name} plugin.',
                    },
                    { name }
                  )}
                </Typography>
              </Box>
              <Box borderColor="neutral200" style={{ borderTop: '1px solid' }}>
                <PermissionRow permissions={listPermissions[name]} name={name} />
              </Box>
            </Box>
          ))}
        </Flex>
      </Box>
    </Box>
  );
};

export default Permissions;
