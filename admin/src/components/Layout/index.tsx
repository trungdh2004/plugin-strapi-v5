import React from 'react';
import PropTypes from 'prop-types';
import { Box } from '@strapi/design-system';
import { Page } from '@strapi/admin/strapi-admin';

export const Layout = ({ children, isLoading = false, title }: any) => {
  if (isLoading) {
    return <Page.Loading />;
  }

  return (
    <Page.Main aria-busy={isLoading}>
      <Box paddingBottom={10} background="neutral100" style={{ minHeight: '100vh' }}>
        {children}
      </Box>
    </Page.Main>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  isLoading: PropTypes.bool,
  title: PropTypes.string,
};

export default Layout;
