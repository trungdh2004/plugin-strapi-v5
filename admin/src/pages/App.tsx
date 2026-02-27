import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Page } from '@strapi/admin/strapi-admin';
import { DesignSystemProvider } from '@strapi/design-system';

import IndexView from './IndexView';
import EditView from './EditView';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

export const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <DesignSystemProvider>
        <Routes>
          <Route index element={<IndexView />} />
          <Route path="create" element={<EditView />} />
          <Route path="edit/:id" element={<EditView />} />
          <Route path="clone/:id" element={<EditView />} />
          <Route path="*" element={<Page.NoData />} />
        </Routes>
      </DesignSystemProvider>
    </QueryClientProvider>
  );
};

export default App;
