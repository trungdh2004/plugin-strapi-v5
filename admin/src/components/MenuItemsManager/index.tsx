import React, { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { useIntl } from 'react-intl';
import { Box, Button, Flex, Grid, Typography } from '@strapi/design-system';
import { Plus, PlusCircle } from '@strapi/icons';

import { EditMenuItem } from '../EditMenuItem';
import { TreeMenu } from '../TreeMenu';
import { TreeMenuItem } from '../TreeMenuItem';
import { HEADER_HEIGHT } from '../../constants';
import { useMenuData, useStickyPosition } from '../../hooks';
import { getTrad } from '../../utils';

/**
 * Get parent documentId from an item.
 */
const getParentDocId = (item: any): string | null => {
  const parent = item?.parent;
  if (!parent) return null;
  if (typeof parent === 'string') return parent;
  return parent.documentId ?? parent.id ?? null;
};

/**
 * Build a tree structure from flat items array.
 */
const buildTree = (flatItems: any[]): any[] => {
  const roots: any[] = [];
  const childrenMap: Record<string, any[]> = {};

  flatItems.forEach((item) => {
    const parentDocId = getParentDocId(item);
    if (!parentDocId) {
      roots.push({ ...item, children: [] });
    } else {
      if (!childrenMap[parentDocId]) {
        childrenMap[parentDocId] = [];
      }
      childrenMap[parentDocId].push({ ...item, children: [] });
    }
  });

  const attachChildren = (nodes: any[]) => {
    nodes.forEach((node) => {
      node.children = (childrenMap[node.documentId] || []).sort(
        (a: any, b: any) => a.order - b.order
      );
      attachChildren(node.children);
    });
  };

  roots.sort((a, b) => a.order - b.order);
  attachChildren(roots);
  return roots;
};

export const MenuItemsManager = ({ fields }: any) => {
  const { formatMessage } = useIntl();
  const [activeLevel, setActiveLevel] = useState<number | null>(null);
  const {
    activeMenuItem,
    addMenuItem,
    deleteMenuItem,
    errors,
    items,
    config,
    modifiedData,
    moveMenuItem,
    setActiveMenuItem,
  } = useMenuData();

  const maxDepth = config?.maxDepth;
  const stickyRef = useRef<HTMLDivElement>(null);
  const { isSticky, stickyWidth } = useStickyPosition(stickyRef as any, !!activeMenuItem);

  const addItemLabel = formatMessage({
    id: getTrad('ui.add.categoryItem'),
    defaultMessage: 'Add category item',
  });

  const renderItems = (treeItems: any[], level = 0) => {
    const parentDocId = getParentDocId(treeItems[0]) ?? null;
    const maxDepthReached = !maxDepth ? false : level + 1 >= maxDepth;

    console.log({
      maxDepthReached,
      level,
      maxDepth,
    });

    const action = (
      <Button
        variant="ghost"
        startIcon={<PlusCircle />}
        onClick={() => addMenuItem(parentDocId)}
        onMouseEnter={() => setActiveLevel(level)}
        onMouseLeave={() => setActiveLevel(null)}
        style={{
          padding: '6px 12px',
          width: '100%',
          justifyContent: 'start',
          borderRadius: '8px',
          border: '1px dashed var(--strapi-neutral-300, #dcdce4)',
          transition: 'all 0.2s ease',
          background: 'white',
        }}
      >
        <Typography variant="pi" fontWeight="bold" textColor="primary600">
          {addItemLabel}
        </Typography>
      </Button>
    );

    return (
      <TreeMenu action={action} level={level} activeLevel={activeLevel}>
        {treeItems.map((item) => {
          const itemDocId = item.documentId;
          const parentId = getParentDocId(item);

          const siblings = modifiedData.items.filter((si: any) => getParentDocId(si) === parentId);
          const itemIndex = modifiedData.items.findIndex((fi: any) => fi.documentId === itemDocId);
          const hasErrors = !!(errors?.items && errors.items[itemIndex]);
          const isActive = itemDocId === activeMenuItem?.documentId;

          return (
            <TreeMenuItem
              key={itemDocId}
              data={item}
              hasErrors={hasErrors}
              isActive={isActive}
              isFirst={item.order === 0}
              isLast={item.order === siblings.length - 1}
              isMaxDepth={maxDepthReached}
              onAddSubmenu={() => addMenuItem(itemDocId)}
              onClick={() => setActiveMenuItem(isActive ? null : item)}
              onDelete={() => deleteMenuItem(itemDocId)}
              onMoveUp={() => moveMenuItem(itemDocId, -1)}
              onMoveDown={() => moveMenuItem(itemDocId, 1)}
            >
              {item.children?.length > 0 && renderItems(item.children, level + 1)}
            </TreeMenuItem>
          );
        })}
      </TreeMenu>
    );
  };

  const treeItems = buildTree(items || []);

  if (!treeItems.length) {
    return (
      <Box
        padding={10}
        background="neutral0"
        hasRadius
        shadow="tableShadow"
        style={{
          borderRadius: '12px',
          border: '1px dashed var(--strapi-neutral-300, #dcdce4)',
          textAlign: 'center',
        }}
      >
        <Flex direction="column" gap={4} alignItems="center">
          <Box background="primary100" hasRadius padding={4} style={{ borderRadius: '16px' }}>
            <Plus style={{ width: 32, height: 32, color: 'var(--strapi-primary-600, #4945ff)' }} />
          </Box>
          <Box>
            <Typography variant="delta" textColor="neutral800">
              {formatMessage({
                id: getTrad('edit.state.empty'),
                defaultMessage: 'Add the first category item',
              })}
            </Typography>
            <Box paddingTop={1}>
              <Typography variant="pi" textColor="neutral500">
                {formatMessage({
                  id: getTrad('edit.state.empty.description'),
                  defaultMessage: 'Start building your category tree by adding items',
                })}
              </Typography>
            </Box>
          </Box>
          <Button
            onClick={() => addMenuItem()}
            startIcon={<Plus />}
            variant="default"
            size="L"
            style={{ borderRadius: '8px', marginTop: '8px' }}
          >
            {addItemLabel}
          </Button>
        </Flex>
      </Box>
    );
  }

  return (
    <Grid.Root gap={6}>
      <Grid.Item col={6} s={12} direction="column">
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
          <Flex justifyContent="space-between" alignItems="center" paddingBottom={3}>
            <Flex gap={2} alignItems="center">
              <Typography
                variant="sigma"
                textColor="neutral600"
                style={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}
              >
                {formatMessage({
                  id: getTrad('edit.section.items'),
                  defaultMessage: 'Category Items',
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
                  {items?.length || 0}
                </Typography>
              </Box>
            </Flex>
          </Flex>
          {renderItems(treeItems)}
        </Box>
      </Grid.Item>
      <Grid.Item col={6} s={12} direction="column">
        {activeMenuItem ? (
          <div
            ref={stickyRef}
            style={{
              width: '100%',
            }}
          >
            <EditMenuItem data={activeMenuItem} fields={fields} />
          </div>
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
              <Box background="neutral100" hasRadius padding={3} style={{ borderRadius: '12px' }}>
                <Typography variant="beta" textColor="neutral400">
                  {'←'}
                </Typography>
              </Box>
              <Typography variant="omega" textColor="neutral500">
                {formatMessage({
                  id: getTrad('edit.state.selectItem'),
                  defaultMessage: 'Select an item from the tree to edit it',
                })}
              </Typography>
            </Flex>
          </Box>
        )}
      </Grid.Item>
    </Grid.Root>
  );
};

MenuItemsManager.propTypes = {
  fields: PropTypes.object.isRequired,
};

export default MenuItemsManager;
