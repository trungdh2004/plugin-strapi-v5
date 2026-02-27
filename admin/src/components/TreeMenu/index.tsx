import React from 'react';
import PropTypes from 'prop-types';
import FlipMove from 'react-flip-move';
import { Flex } from '@strapi/design-system';

import { Wrapper } from './styled';

export const TreeMenu = ({ action, activeLevel = null, children, level = 0 }) => {
  return (
    <Wrapper level={level} activeLevel={activeLevel}>
      <Flex direction="column" alignItems="stretch" gap={3}>
        <FlipMove typeName={null}>
          {children}
          {action && <Flex justifyContent="start">{action}</Flex>}
        </FlipMove>
      </Flex>
    </Wrapper>
  );
};

TreeMenu.propTypes = {
  action: PropTypes.node,
  activeLevel: PropTypes.number,
  children: PropTypes.node.isRequired,
  level: PropTypes.number,
};

export default TreeMenu;
