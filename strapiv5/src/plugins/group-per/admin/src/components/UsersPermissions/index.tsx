import { forwardRef, memo, useState, useCallback } from 'react';
import { Box, Card, Grid, Typography } from '@strapi/design-system';
import { useIntl } from 'react-intl';
import { useFormikContext, FieldArray } from 'formik';
import { PermissionsProvider, PermissionsContextValue } from '../../contexts/PermissionsProvider';
import BoxItem from '../BoxItem';
import Permissions from '../Permissions';

interface UsersPermissionsProps {
  permissions: Record<string, any>;
  routes: Record<string, any>;
}

const UsersPermissions = forwardRef<HTMLDivElement, UsersPermissionsProps>((props, ref) => {
  const { permissions, routes } = props;
  const { formatMessage } = useIntl();
  const { values, setFieldValue } = useFormikContext<any>();

  const [selected, setSelected] = useState<any>({
    name: '',
    actions: [],
    isSelect: false,
  });

  const onChangeSelect = useCallback((name: string, value: any) => {
    setSelected((prev: any) => ({ ...prev, [name]: value }));
  }, []);

  const onResetSelected = useCallback(() => {
    setSelected({ name: '', actions: [], isSelect: false });
  }, []);

  const onSelected = useCallback((data: any) => {
    setSelected(data);
  }, []);

  const providerValue: PermissionsContextValue = {
    listPermissions: permissions,
    routes,
    selected,
    onChangeSelect,
    onSelected,
    onResetSelected,
  };

  return (
    <PermissionsProvider value={providerValue}>
      <Box marginTop={4} ref={ref}>
        <Grid.Root gap={6}>
          <Grid.Item col={12} s={12} direction="column" alignItems="stretch">
            <Typography variant="delta" textColor="neutral800">
              {formatMessage({
                id: 'group-per.features',
                defaultMessage: 'Features',
              })}
            </Typography>
          </Grid.Item>
          <Grid.Item col={6} s={12} direction="column" alignItems="stretch">
            <FieldArray
              name="actions"
              render={(arrayHelpers) => (
                <div>
                  {values.actions.map((item: any, index: number) => (
                    <BoxItem
                      {...item}
                      key={index}
                      index={index}
                      onDelete={() => {
                        arrayHelpers.remove(index);
                      }}
                      onOwner={(checked: boolean) => {
                        setFieldValue(`actions.${index}.is_owner`, checked);
                      }}
                    />
                  ))}

                  {values.actions.length === 0 && (
                    <Box
                      padding={4}
                      background="neutral0"
                      borderColor="neutral150"
                      style={{
                        borderStyle: 'dashed',
                        borderWidth: '1px',
                        borderRadius: '4px',
                        textAlign: 'center',
                      }}
                    >
                      <Typography textColor="neutral600" variant="omega">
                        {formatMessage({
                          id: 'group-per.empty.permissions',
                          defaultMessage: 'No permissions added yet',
                        })}
                      </Typography>
                    </Box>
                  )}
                </div>
              )}
            />
          </Grid.Item>
          <Grid.Item col={6} s={12} direction="column" alignItems="stretch">
            <Card padding={4}>
              <Permissions />
            </Card>
          </Grid.Item>
        </Grid.Root>
      </Box>
    </PermissionsProvider>
  );
});

UsersPermissions.displayName = 'UsersPermissions';

export default memo(UsersPermissions);
