import { useCallback, useMemo, memo } from 'react';
import { Box, Checkbox, Flex, Grid, Typography } from '@strapi/design-system';
import { difference, union } from 'lodash';
import { useIntl } from 'react-intl';
import styled from 'styled-components';
import { usePermissionsContext } from '../../contexts/PermissionsProvider';
import CheckboxWrapper from './CheckboxWrapper';

const Border = styled.div`
  flex: 1;
  align-self: center;
  border-top: 1px solid ${({ theme }) => theme.colors.neutral150};
`;

interface SubCategoryProps {
  subCategory: {
    label: string;
    name: string;
    actions: any[];
  };
}

const SubCategory = ({ subCategory }: SubCategoryProps) => {
  const { formatMessage } = useIntl();
  const { selected, onChangeSelect } = usePermissionsContext();

  const currentActions = useMemo(() => selected?.actions ?? [], [selected]);
  const actionsSet = useMemo(() => new Set(currentActions), [currentActions]);

  const allActionValues = useMemo(
    () => subCategory.actions.map((action) => action.value),
    [subCategory.actions]
  );

  const hasAllActionsSelected = useMemo(
    () => allActionValues.every((val) => actionsSet.has(val)),
    [allActionValues, actionsSet]
  );

  const hasSomeActionsSelected = useMemo(() => {
    if (hasAllActionsSelected) return false;
    return allActionValues.some((val) => actionsSet.has(val));
  }, [allActionValues, actionsSet, hasAllActionsSelected]);

  const handleChangeSelectAll = useCallback(
    (value: boolean) => {
      const dataAction = value
        ? union(currentActions, allActionValues)
        : difference(currentActions, allActionValues);
      onChangeSelect('actions', dataAction);
    },
    [currentActions, allActionValues, onChangeSelect]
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
            {formatMessage({
              id: 'app.utils.select-all',
              defaultMessage: 'Select all',
            })}
          </Checkbox>
        </Box>
      </Flex>
      <Flex paddingTop={6} paddingBottom={6}>
        <Grid.Root gap={2} style={{ flex: 1 }}>
          {subCategory.actions.map((action) => (
            <Grid.Item col={6} s={12} key={action.name} direction="column" alignItems="stretch">
              <CheckboxWrapper padding={2} hasRadius>
                <Checkbox
                  checked={actionsSet.has(action.value)}
                  onCheckedChange={(value: boolean) => {
                    const dataAction = value
                      ? union(currentActions, [action.value])
                      : difference(currentActions, [action.value]);
                    onChangeSelect('actions', dataAction);
                  }}
                >
                  {action.label}
                </Checkbox>
              </CheckboxWrapper>
            </Grid.Item>
          ))}
        </Grid.Root>
      </Flex>
    </Box>
  );
};

export default memo(SubCategory);
