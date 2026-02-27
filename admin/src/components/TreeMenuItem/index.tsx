import React, { forwardRef } from 'react';
import PropTypes from 'prop-types';
import { useIntl } from 'react-intl';
import { Flex, Typography, Box, Badge } from '@strapi/design-system';
import { Plus, ChevronDown, ChevronUp, Trash } from '@strapi/icons';

import { getTrad } from '../../utils/getTrad';
import { Toolbar } from '../Toolbar';
import { ItemCard, Label, Wrapper } from './styled';

export const TreeMenuItem = forwardRef<HTMLDivElement, any>(
  (
    {
      children,
      data,
      hasErrors = false,
      isFirst = false,
      isLast = false,
      isActive = false,
      isMaxDepth = false,
      onAddSubmenu = () => {},
      onClick = () => {},
      onDelete = () => {},
      onMoveUp = () => {},
      onMoveDown = () => {},
    },
    ref
  ) => {
    const { formatMessage } = useIntl();

    const actions = [
      {
        hidden: isMaxDepth,
        icon: <Plus />,
        label: formatMessage({
          id: getTrad('ui.add.category'),
          defaultMessage: 'Add subCategory',
        }),
        onClick: onAddSubmenu,
      },
      {
        hidden: isLast,
        icon: <ChevronDown />,
        label: formatMessage({
          id: getTrad('ui.move.categoryItem.down'),
          defaultMessage: 'Move item down',
        }),
        onClick: onMoveDown,
      },
      {
        hidden: isFirst,
        icon: <ChevronUp />,
        label: formatMessage({
          id: getTrad('ui.move.categoryItem.up'),
          defaultMessage: 'Move item up',
        }),
        onClick: onMoveUp,
      },
      {
        hidden: false,
        icon: <Trash />,
        label: formatMessage({
          id: getTrad('ui.delete.categoryItem'),
          defaultMessage: 'Delete Category item',
        }),
        onClick: onDelete,
      },
    ];

    return (
      <div ref={ref}>
        <Wrapper isActive={isActive} hasErrors={hasErrors}>
          <ItemCard isActive={isActive} hasErrors={hasErrors} onClick={onClick}>
            <Flex alignItems="center" gap={2} style={{ flex: 1, minWidth: 0 }}>
              <Label>
                {!!data.title ? (
                  <Typography
                    variant="omega"
                    fontWeight={isActive ? 'bold' : 'semiBold'}
                    textColor={isActive ? 'primary700' : 'neutral800'}
                  >
                    {data.title}
                  </Typography>
                ) : (
                  <Typography textColor="neutral400" style={{ fontStyle: 'italic' }}>
                    {formatMessage({
                      id: getTrad('ui.untitled'),
                      defaultMessage: 'Untitled',
                    })}
                  </Typography>
                )}
              </Label>
            </Flex>
            {isActive && <Toolbar actions={actions} />}
          </ItemCard>
        </Wrapper>
        {children}
      </div>
    );
  }
);

TreeMenuItem.propTypes = {
  children: PropTypes.node,
  data: PropTypes.shape({
    title: PropTypes.string,
  }).isRequired,
  hasErrors: PropTypes.bool,
  isActive: PropTypes.bool,
  isFirst: PropTypes.bool,
  isLast: PropTypes.bool,
  isMaxDepth: PropTypes.bool,
  onAddSubmenu: PropTypes.func,
  onClick: PropTypes.func,
  onDelete: PropTypes.func,
  onMoveUp: PropTypes.func,
  onMoveDown: PropTypes.func,
};

export default TreeMenuItem;
