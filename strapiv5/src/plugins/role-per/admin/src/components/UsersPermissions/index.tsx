import { forwardRef, memo } from 'react';
import { Box, Grid } from '@strapi/design-system';
import {
  UsersPermissionsProvider,
  UsersPermissionsContextValue,
} from '../../contexts/PermissionsProvider';
import Permissions from '../Permissions';

interface UsersPermissionsProps {
  permissions: Record<string, any>;
  routes: Record<string, any>;
}

const initState = (
  permissions: Record<string, any>,
  routes: Record<string, any>
): UsersPermissionsContextValue => {
  return {
    modifiedData: permissions,
    initialData: permissions,
    listPermissions: permissions,
    routes,
    selected: {
      name: '',
      actions: [],
      type: 'create',
    },
  };
};

const UsersPermissions = forwardRef<HTMLDivElement, UsersPermissionsProps>((props, ref) => {
  const { permissions, routes } = props;
  const providerValue = initState(permissions, routes);

  return (
    <UsersPermissionsProvider value={providerValue}>
      <Box marginTop={4}>
        <Grid.Root gap={6}>
          <Grid.Item col={12} s={12} direction="column" alignItems="stretch">
            <Box background="neutral0" hasRadius shadow="filterShadow" padding={4}>
              <Permissions />
            </Box>
          </Grid.Item>
        </Grid.Root>
      </Box>
    </UsersPermissionsProvider>
  );
});

UsersPermissions.displayName = 'UsersPermissions';

export default memo(UsersPermissions);
