import React from 'react';
import PropTypes from 'prop-types';
import { Box, Flex, Typography } from '@strapi/design-system';

export const Section = ({ children, gap = 4, title }: any) => {
  return (
    <Box
      background="neutral0"
      hasRadius
      shadow="tableShadow"
      padding={6}
      style={{
        borderRadius: '12px',
        border: '1px solid var(--strapi-neutral-150, #eaeaef)',
      }}
    >
      <Flex direction="column" alignItems="stretch" gap={gap}>
        {!!title && (
          <Flex gap={3} alignItems="center" paddingBottom={2}>
            <Box
              style={{
                width: '4px',
                height: '20px',
                borderRadius: '4px',
                background: 'var(--strapi-primary-600, #4945ff)',
              }}
            />
            <Typography variant="delta" fontWeight="bold" textColor="neutral800">
              {title}
            </Typography>
          </Flex>
        )}
        {children}
      </Flex>
    </Box>
  );
};

Section.propTypes = {
  children: PropTypes.node,
  gap: PropTypes.number,
  title: PropTypes.string,
};

export default Section;
