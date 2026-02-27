import { useState, useMemo } from 'react';
import { Box, Flex, Field, Typography, Badge } from '@strapi/design-system';
import { useIntl } from 'react-intl';
import { usePermissionsContext } from '../../contexts/PermissionsProvider';
import formatPluginName from '../../utils/formatPluginName';
import PermissionRow from './PermissionRow';

const Permissions = () => {
  const { listPermissions, onChangeSelect, selected } = usePermissionsContext();
  const { formatMessage } = useIntl();
  const [err, setErr] = useState({
    name: false,
    permissions: false,
  });

  const sortedNames = useMemo(() => Object.keys(listPermissions).sort(), [listPermissions]);

  const selectedCount = selected?.actions?.length ?? 0;

  return (
    <Box>
      {/* Name Input + Actions */}
      <Box marginBottom={5}>
        <Field.Root error={err.name ? 'Name is required' : undefined} required>
          <Field.Label>
            {formatMessage({
              id: 'global.name',
              defaultMessage: 'Name',
            })}
          </Field.Label>
          <Field.Input
            name="selected-name"
            placeholder={formatMessage({
              id: 'group-per.actions.namePlaceholder',
              defaultMessage: 'e.g. Read Access, Admin Actions...',
            })}
            value={selected.name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              onChangeSelect('name', e.target.value);
              setErr((prev) => ({ ...prev, name: false }));
            }}
          />
          <Field.Error />
        </Field.Root>
      </Box>

      {/* Permissions Section */}
      <Box marginBottom={5}>
        <Flex justifyContent="space-between" alignItems="center" paddingBottom={3}>
          <Flex gap={2} alignItems="center">
            <Typography
              variant="sigma"
              textColor={err.permissions ? 'danger600' : 'neutral600'}
              style={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}
            >
              {formatMessage({
                id: 'group-per.permissions.list',
                defaultMessage: 'Permissions',
              })}
            </Typography>
            {selectedCount > 0 && (
              <Badge size="S" textColor="success600" backgroundColor="success100">
                {selectedCount} selected
              </Badge>
            )}
          </Flex>
        </Flex>

        <Flex direction="column" alignItems="stretch" gap={3}>
          {sortedNames.map((name) => (
            <Box
              key={name}
              hasRadius
              style={{
                borderRadius: '8px',
                border: '1px solid var(--strapi-neutral-200, #dcdce4)',
                overflow: 'hidden',
              }}
            >
              <Box padding={4} background="neutral100">
                <Typography fontWeight="bold" variant="omega">
                  {formatPluginName(name)}
                </Typography>
                <Typography variant="pi" textColor="neutral500">
                  {' '}
                  —{' '}
                  {formatMessage(
                    {
                      id: 'users-permissions.Plugin.permissions.plugins.description',
                      defaultMessage: 'Define all allowed actions for the {name} plugin.',
                    },
                    { name }
                  )}
                </Typography>
              </Box>
              <Box style={{ borderTop: '1px solid var(--strapi-neutral-200, #dcdce4)' }}>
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
