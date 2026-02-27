import { useCallback, useMemo, memo } from 'react';
import { Box, Checkbox, Flex, Grid, Typography } from '@strapi/design-system';
import { useFormikContext } from 'formik';
import { difference, union } from 'lodash';
import { useIntl } from 'react-intl';
import styled from 'styled-components';
import { useUsersPermissions } from '../../contexts/PermissionsProvider';
import BoundRoute from './BoundRoute';
import CheckboxWrapper from './CheckboxWrapper';

const Border = styled.div`
  flex: 1;
  align-self: center;
  border-top: 1px solid ${({ theme }) => theme.colors.neutral150};
`;

interface ActionItemProps {
  action: any;
  isChecked: boolean;
  onToggle: (value: boolean) => void;
  method: string;
  path: string;
}

const ActionItem = memo(({ action, isChecked, onToggle, method, path }: ActionItemProps) => {
  return (
    <Grid.Item col={6} s={12} direction="column" alignItems="stretch">
      <CheckboxWrapper padding={2} hasRadius>
        <Checkbox checked={isChecked} onCheckedChange={onToggle}>
          {action.label}
        </Checkbox>
        <BoundRoute method={method} path={path} />
      </CheckboxWrapper>
    </Grid.Item>
  );
});

ActionItem.displayName = 'ActionItem';

interface SubCategoryProps {
  subCategory: {
    label: string;
    name: string;
    actions: any[];
  };
}

const SubCategory = ({ subCategory }: SubCategoryProps) => {
  const { formatMessage } = useIntl();
  const { values, setFieldValue } = useFormikContext<{ permissions: string[] }>();
  const { routes } = useUsersPermissions();

  const permissionsSet = useMemo(() => new Set(values.permissions), [values.permissions]);

  const allActionValues = useMemo(
    () => subCategory.actions.map((action) => action.value),
    [subCategory.actions]
  );

  const hasAllActionsSelected = useMemo(
    () => allActionValues.every((actionValue) => permissionsSet.has(actionValue)),
    [permissionsSet, allActionValues]
  );

  const hasSomeActionsSelected = useMemo(() => {
    if (hasAllActionsSelected) return false;
    return allActionValues.some((actionValue) => permissionsSet.has(actionValue));
  }, [permissionsSet, allActionValues, hasAllActionsSelected]);

  const handleChangeSelectAll = useCallback(
    (value: boolean) => {
      requestAnimationFrame(() => {
        const dataAction = value
          ? union(values.permissions, allActionValues)
          : difference(values.permissions, allActionValues);
        setFieldValue('permissions', dataAction);
      });
    },
    [values.permissions, allActionValues, setFieldValue]
  );

  const routeCache = useMemo(() => {
    const cache = new Map<string, { method: string; path: string }>();
    subCategory.actions.forEach((action) => {
      const split = action.value.split('.');
      const route = routes[split[0]];
      const pathResolved = split.slice(1).join('.');
      const method = Array.isArray(route)
        ? route.find((r: any) => r.handler.endsWith(pathResolved))
        : undefined;
      cache.set(action.value, {
        method: method?.method || 'GET',
        path: method?.path || '/no-path-found',
      });
    });
    return cache;
  }, [subCategory.actions, routes]);

  const createToggleHandler = useCallback(
    (actionValue: string) => (value: boolean) => {
      requestAnimationFrame(() => {
        const dataAction = value
          ? union(values.permissions, [actionValue])
          : difference(values.permissions, [actionValue]);
        setFieldValue('permissions', dataAction);
      });
    },
    [values.permissions, setFieldValue]
  );

  const toggleHandlers = useMemo(() => {
    const handlers = new Map<string, (value: boolean) => void>();
    subCategory.actions.forEach((action) => {
      handlers.set(action.value, createToggleHandler(action.value));
    });
    return handlers;
  }, [subCategory.actions, createToggleHandler]);

  const actionItems = useMemo(
    () =>
      subCategory.actions.map((action) => {
        const routeInfo = routeCache.get(action.value)!;
        const isChecked = permissionsSet.has(action.value);
        const toggleHandler = toggleHandlers.get(action.value)!;

        return (
          <ActionItem
            key={action.value}
            action={action}
            isChecked={isChecked}
            onToggle={toggleHandler}
            method={routeInfo.method}
            path={routeInfo.path}
          />
        );
      }),
    [subCategory.actions, routeCache, permissionsSet, toggleHandlers]
  );

  const selectAllText = useMemo(
    () =>
      formatMessage({
        id: 'app.utils.select-all',
        defaultMessage: 'Select all',
      }),
    [formatMessage]
  );

  return (
    <Box>
      <Flex justifyContent="space-between" alignItems="center">
        <Box paddingRight={4}>
          <Typography variant="sigma" textColor="neutral600">
            {subCategory.label}
          </Typography>
        </Box>
        <Border />
        <Box paddingLeft={4}>
          <Checkbox
            checked={
              hasAllActionsSelected ? true : hasSomeActionsSelected ? 'indeterminate' : false
            }
            onCheckedChange={handleChangeSelectAll}
          >
            {selectAllText}
          </Checkbox>
        </Box>
      </Flex>
      <Flex paddingTop={6} paddingBottom={6}>
        <Grid.Root gap={2} style={{ flex: 1 }}>
          {actionItems}
        </Grid.Root>
      </Flex>
    </Box>
  );
};

export default memo(SubCategory);
