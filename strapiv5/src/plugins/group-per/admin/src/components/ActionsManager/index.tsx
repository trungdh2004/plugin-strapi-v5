import { forwardRef, memo, useState, useCallback } from 'react';
import { Box, Button, Flex, Grid, Typography } from '@strapi/design-system';
import { Check, Cross, Plus, PlusCircle } from '@strapi/icons';
import { useIntl } from 'react-intl';
import { useFormikContext, FieldArray } from 'formik';
import { PermissionsProvider, PermissionsContextValue } from '../../contexts/PermissionsProvider';
import ActionItem from '../ActionItem';
import Permissions from '../Permissions';

interface ActionsManagerProps {
  permissions: Record<string, any>;
  routes: Record<string, any>;
}

const ActionsManager = forwardRef<HTMLDivElement, ActionsManagerProps>((props, ref) => {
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

  const handleAddNew = useCallback(() => {
    setSelected({
      name: '',
      actions: [],
      isSelect: false,
    });
    // Mark it as "editing mode" by ensuring the panel shows
    setSelected((prev: any) => ({ ...prev, isAdding: true }));
  }, []);

  const providerValue: PermissionsContextValue = {
    listPermissions: permissions,
    routes,
    selected,
    onChangeSelect,
    onSelected,
    onResetSelected,
  };

  const handleSaveAction = useCallback(() => {
    if (!selected.name || selected.actions.length === 0) return;

    if (selected.isSelect) {
      const updated = [...values.actions];
      updated[selected.index!] = {
        name: selected.name,
        actions: selected.actions,
        is_owner: selected.is_owner ?? false,
      };
      setFieldValue('actions', updated);
    } else {
      setFieldValue('actions', [
        ...values.actions,
        { name: selected.name, actions: selected.actions, is_owner: false },
      ]);
    }
    onResetSelected();
  }, [selected, values.actions, setFieldValue, onResetSelected]);

  const isEditing = selected?.isSelect || selected?.isAdding;
  const actionCount = values.actions?.length ?? 0;

  return (
    <PermissionsProvider value={providerValue}>
      <Box marginTop={4} ref={ref}>
        {/* Section Header */}
        <Flex gap={3} alignItems="center" paddingBottom={4}>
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
              id: 'group-per.actions.section',
              defaultMessage: 'Actions',
            })}
          </Typography>
        </Flex>

        <Grid.Root gap={6}>
          {/* Left Panel - Actions List */}
          <Grid.Item col={6} s={6} direction="column" alignItems="stretch">
            <Box
              background="neutral0"
              hasRadius
              padding={4}
              shadow="tableShadow"
              style={{
                borderRadius: '12px',
                border: '1px solid var(--strapi-neutral-150, #eaeaef)',
                width: '100%',
              }}
            >
              {/* List Header */}
              <Flex justifyContent="space-between" alignItems="center" paddingBottom={3}>
                <Flex gap={2} alignItems="center">
                  <Typography
                    variant="sigma"
                    textColor="neutral600"
                    style={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}
                  >
                    {formatMessage({
                      id: 'group-per.actions.list',
                      defaultMessage: 'Action Groups',
                    })}
                  </Typography>
                  <Box
                    background="neutral200"
                    hasRadius
                    padding={1}
                    paddingLeft={2}
                    paddingRight={2}
                    style={{ borderRadius: '10px' }}
                  >
                    <Typography variant="pi" fontWeight="bold" textColor="neutral600">
                      {actionCount}
                    </Typography>
                  </Box>
                </Flex>
              </Flex>

              <FieldArray
                name="actions"
                render={(arrayHelpers) => (
                  <Flex direction="column" gap={2}>
                    {values.actions.map((item: any, index: number) => (
                      <ActionItem
                        key={index}
                        name={item.name}
                        actions={item.actions}
                        is_owner={item.is_owner}
                        index={index}
                        isActive={selected?.isSelect && selected?.index === index}
                        isEditDisabled={false}
                        onEdit={() => {
                          onSelected({
                            ...item,
                            index,
                            isSelect: true,
                          });
                        }}
                        onDelete={() => {
                          arrayHelpers.remove(index);
                          if (selected?.index === index) {
                            onResetSelected();
                          }
                        }}
                        onOwner={(checked: boolean) => {
                          setFieldValue(`actions.${index}.is_owner`, checked);
                        }}
                      />
                    ))}

                    {/* Add Action Button */}
                    <Button
                      variant="ghost"
                      startIcon={<PlusCircle />}
                      onClick={handleAddNew}
                      style={{
                        padding: '10px 12px',
                        width: '100%',
                        justifyContent: 'start',
                        borderRadius: '10px',
                        border: '1px dashed var(--strapi-neutral-300, #dcdce4)',
                        transition: 'all 0.2s ease',
                        background: 'white',
                        marginTop: actionCount > 0 ? '4px' : '0px',
                      }}
                    >
                      <Typography variant="pi" fontWeight="bold" textColor="primary600">
                        {formatMessage({
                          id: 'group-per.actions.add',
                          defaultMessage: 'Add an action group',
                        })}
                      </Typography>
                    </Button>

                    {/* Empty State */}
                    {actionCount === 0 && !isEditing && (
                      <Box
                        padding={8}
                        style={{
                          textAlign: 'center',
                        }}
                      >
                        <Flex direction="column" gap={3} alignItems="center">
                          <Box
                            background="primary100"
                            hasRadius
                            padding={3}
                            style={{ borderRadius: '12px' }}
                          >
                            <Plus
                              style={{
                                width: 24,
                                height: 24,
                                color: 'var(--strapi-primary-600, #4945ff)',
                              }}
                            />
                          </Box>
                          <Box>
                            <Typography variant="omega" textColor="neutral600">
                              {formatMessage({
                                id: 'group-per.empty.actions',
                                defaultMessage:
                                  'No action groups yet. Click the button above to add one.',
                              })}
                            </Typography>
                          </Box>
                        </Flex>
                      </Box>
                    )}
                  </Flex>
                )}
              />
            </Box>
          </Grid.Item>

          {/* Right Panel - Edit / Permissions */}
          <Grid.Item col={6} s={6} direction="column" alignItems="stretch">
            {isEditing ? (
              <Box
                background="neutral0"
                hasRadius
                padding={6}
                shadow="tableShadow"
                style={{
                  borderRadius: '12px',
                  border: '1px solid var(--strapi-neutral-150, #eaeaef)',
                  width: '100%',
                }}
              >
                {/* Edit Panel Header */}
                <Flex justifyContent="space-between" alignItems="center" paddingBottom={4}>
                  <Flex gap={3} alignItems="center">
                    <Box
                      background="primary100"
                      hasRadius
                      padding={2}
                      style={{
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Typography variant="pi" fontWeight="bold" textColor="primary600">
                        {selected?.isSelect ? `#${(selected.index ?? 0) + 1}` : 'New'}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="delta" fontWeight="bold" textColor="neutral800">
                        {selected?.isSelect
                          ? formatMessage({
                              id: 'group-per.actions.edit',
                              defaultMessage: 'Edit Action Group',
                            })
                          : formatMessage({
                              id: 'group-per.actions.new',
                              defaultMessage: 'New Action Group 1',
                            })}
                      </Typography>
                      <Typography variant="pi" textColor="neutral500">
                        {formatMessage({
                          id: 'group-per.actions.configure',
                          defaultMessage: 'Configure the action group details below',
                        })}
                      </Typography>
                    </Box>
                  </Flex>
                  <Flex gap={2}>
                    <Button
                      variant="tertiary"
                      onClick={onResetSelected}
                      startIcon={<Cross />}
                      size="S"
                      style={{ borderRadius: '8px' }}
                    >
                      {formatMessage({ id: 'group-per.cancel', defaultMessage: 'Cancel' })}
                    </Button>
                    <Button
                      onClick={handleSaveAction}
                      startIcon={<Check />}
                      size="S"
                      style={{ borderRadius: '8px' }}
                    >
                      {formatMessage({
                        id: 'group-per.save',
                        defaultMessage: selected?.isSelect ? 'Update' : 'Add',
                      })}
                    </Button>
                  </Flex>
                </Flex>
                <Box
                  style={{
                    borderTop: '1px solid var(--strapi-neutral-150, #eaeaef)',
                    paddingTop: '16px',
                  }}
                >
                  <Permissions />
                </Box>
              </Box>
            ) : (
              <Box
                background="neutral0"
                hasRadius
                padding={8}
                shadow="tableShadow"
                style={{
                  borderRadius: '12px',
                  border: '1px dashed var(--strapi-neutral-300, #dcdce4)',
                  textAlign: 'center',
                  width: '100%',
                }}
              >
                <Flex direction="column" gap={3} alignItems="center">
                  <Box
                    background="neutral100"
                    hasRadius
                    padding={3}
                    style={{ borderRadius: '12px' }}
                  >
                    <Typography variant="beta" textColor="neutral400">
                      {'←'}
                    </Typography>
                  </Box>
                  <Typography variant="omega" textColor="neutral500">
                    {formatMessage({
                      id: 'group-per.actions.selectToEdit',
                      defaultMessage:
                        'Select an action group from the list to edit, or add a new one',
                    })}
                  </Typography>
                </Flex>
              </Box>
            )}
          </Grid.Item>
        </Grid.Root>
      </Box>
    </PermissionsProvider>
  );
});

ActionsManager.displayName = 'ActionsManager';

export default memo(ActionsManager);
