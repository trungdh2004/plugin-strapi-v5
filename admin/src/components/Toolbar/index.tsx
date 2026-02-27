import React from 'react';
import PropTypes from 'prop-types';
import { IconButton } from '@strapi/design-system';
import { StyledIconButtonGroup } from './styled';

export const Toolbar = ({ actions }) => {
  const visibleActions = actions.filter(({ hidden }) => !hidden);

  return (
    <StyledIconButtonGroup onClick={(e) => e.stopPropagation()}>
      {visibleActions.map(({ icon, label, onClick }, i) => (
        <IconButton
          key={i}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          label={label}
        >
          {icon}
        </IconButton>
      ))}
    </StyledIconButtonGroup>
  );
};

Toolbar.propTypes = {
  actions: PropTypes.arrayOf(
    PropTypes.shape({
      hidden: PropTypes.bool,
      icon: PropTypes.node.isRequired,
      label: PropTypes.string.isRequired,
      onClick: PropTypes.func.isRequired,
    })
  ).isRequired,
};

export default Toolbar;
