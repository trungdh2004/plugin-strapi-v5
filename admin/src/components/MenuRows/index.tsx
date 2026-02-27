import React from 'react';
import PropTypes from 'prop-types';
import { useIntl } from 'react-intl';
import { Badge, Flex, IconButton, Typography, Box } from '@strapi/design-system';
import { Table } from '@strapi/admin/strapi-admin';
import { Pencil, Trash, Duplicate } from '@strapi/icons';

import { getTrad } from '../../utils';

export const MenuRows = ({ data, onClickClone, onClickDelete, onClickEdit }: any) => {
  const { formatMessage } = useIntl();
  const rows = [...data];

  return (
    <>
      {rows.map((row: any) => (
        <Table.Row
          key={row.documentId}
          onClick={() => onClickEdit(row.documentId)}
          style={{ cursor: 'pointer', transition: 'background 0.15s ease' }}
        >
          <Table.Cell>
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
                  minWidth: '32px',
                  height: '32px',
                }}
              >
                <Typography variant="pi" fontWeight="bold" textColor="primary600">
                  {row.title?.charAt(0)?.toUpperCase() || '?'}
                </Typography>
              </Box>
              <Box>
                <Typography variant="omega" fontWeight="semiBold" textColor="neutral800">
                  {row.title}
                </Typography>
                <Typography variant="pi" textColor="neutral500">
                  /{row.slug}
                </Typography>
              </Box>
            </Flex>
          </Table.Cell>
          <Table.Cell>
            <Flex gap={2} alignItems="center">
              <Badge
                backgroundColor="neutral150"
                textColor="neutral700"
                style={{ borderRadius: '10px', padding: '2px 10px' }}
              >
                {row.items?.length || 0}
              </Badge>
              <Typography variant="pi" textColor="neutral500">
                {formatMessage(
                  {
                    id: getTrad('ui.items'),
                    defaultMessage: '{number, plural, =0 {items} one {item} other {items}}',
                  },
                  { number: row.items?.length || 0 }
                )}
              </Typography>
            </Flex>
          </Table.Cell>
          <Table.Cell>
            <Flex justifyContent="end" gap={1} onClick={(e: any) => e.stopPropagation()}>
              <IconButton
                onClick={() => onClickEdit(row.documentId)}
                label={formatMessage({ id: getTrad('ui.edit'), defaultMessage: 'Edit' })}
                variant="ghost"
              >
                <Pencil />
              </IconButton>
              <IconButton
                onClick={() => onClickClone(row.documentId)}
                label={formatMessage({ id: getTrad('ui.clone'), defaultMessage: 'Clone' })}
                variant="ghost"
              >
                <Duplicate />
              </IconButton>
              <IconButton
                onClick={() => onClickDelete(row.documentId)}
                label={formatMessage({ id: getTrad('ui.delete'), defaultMessage: 'Delete' })}
                variant="ghost"
              >
                <Trash />
              </IconButton>
            </Flex>
          </Table.Cell>
        </Table.Row>
      ))}
    </>
  );
};

MenuRows.propTypes = {
  data: PropTypes.array,
  onClickClone: PropTypes.func,
  onClickDelete: PropTypes.func,
  onClickEdit: PropTypes.func,
};

export default MenuRows;
