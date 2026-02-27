import React from 'react';
import PropTypes from 'prop-types';
import { useIntl } from 'react-intl';
import { Box, Typography, Flex, Tabs, Badge } from '@strapi/design-system';

import { FormLayout } from '../FormLayout';
import { useMenuData } from '../../hooks/useMenuData';
import { camelToTitle, getTrad, serializeFields } from '../../utils';

export const EditMenuItem = ({ data, fields }: { data: any; fields: any }) => {
  const { formatMessage } = useIntl();
  const { errors, modifiedData, schema } = useMenuData();

  const itemIndex = modifiedData.items.findIndex(
    (item: any) => item.documentId === data.documentId
  );
  const hasItemError = !!(errors?.items && errors.items[itemIndex]);

  const tabKeys = Object.keys(fields);

  const hasTabError = (key: string) => {
    if (!hasItemError) {
      return false;
    }

    const errorFieldKeys = Object.keys(errors.items[itemIndex]);
    const tabFieldKeys = fields[key].map((field: any) => field?.input?.name);
    return errorFieldKeys.some((name) => tabFieldKeys.includes(name));
  };

  const errorTabValue = tabKeys.find((key) => hasTabError(key));

  if (itemIndex === -1) {
    return null;
  }

  const itemTitle =
    data.title ||
    formatMessage({
      id: getTrad('ui.untitled'),
      defaultMessage: 'Untitled',
    });

  return (
    <Box
      background="neutral0"
      hasRadius
      padding={6}
      shadow="tableShadow"
      borderColor="neutral150"
      style={{
        borderRadius: '12px',
        border: '1px solid',
        borderColor: 'var(--strapi-neutral-150, #eaeaef)',
      }}
    >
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
              #{itemIndex + 1}
            </Typography>
          </Box>
          <Box>
            <Typography variant="delta" fontWeight="bold" textColor="neutral800">
              {itemTitle}
            </Typography>
            <Typography variant="pi" textColor="neutral500">
              {formatMessage({
                id: getTrad('edit.tabs.subtitle'),
                defaultMessage: 'Configure the item details below',
              })}
            </Typography>
          </Box>
        </Flex>
        {hasItemError && (
          <Badge size="S" textColor="danger600" backgroundColor="danger100">
            {formatMessage({
              id: getTrad('ui.hasErrors'),
              defaultMessage: 'Has errors',
            })}
          </Badge>
        )}
      </Flex>

      <Box
        style={{
          borderTop: '1px solid var(--strapi-neutral-150, #eaeaef)',
          paddingTop: '16px',
        }}
      >
        <Tabs.Root defaultValue={tabKeys[0]} variant="simple" hasError={errorTabValue}>
          <Tabs.List
            aria-label={formatMessage({
              id: getTrad('edit.tabs.title'),
              defaultMessage: 'Edit item',
            })}
            style={{
              borderBottom: '2px solid var(--strapi-neutral-150, #eaeaef)',
              marginBottom: '4px',
            }}
          >
            {tabKeys.map((key) => (
              <Tabs.Trigger key={key} value={key}>
                {formatMessage({
                  id: getTrad(`edit.tabs.title.${key}`),
                  defaultMessage: camelToTitle(key),
                })}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {tabKeys.map((key) => {
            const itemFields = serializeFields('items', itemIndex, fields[key]);

            return (
              <Tabs.Content key={key} value={key}>
                <Box paddingTop={5}>
                  <Flex direction="column" alignItems="stretch" gap={5}>
                    <FormLayout fields={itemFields} />
                  </Flex>
                </Box>
              </Tabs.Content>
            );
          })}
        </Tabs.Root>
      </Box>
    </Box>
  );
};

EditMenuItem.propTypes = {
  data: PropTypes.object.isRequired,
  fields: PropTypes.object.isRequired,
};

export default EditMenuItem;
