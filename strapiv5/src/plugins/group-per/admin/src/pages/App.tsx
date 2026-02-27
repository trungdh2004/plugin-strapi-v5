import { Page } from '@strapi/strapi/admin';
import { Routes, Route } from 'react-router-dom';
import { DesignSystemProvider } from '@strapi/design-system';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { HomePage } from './HomePage';
import { CreateFeature } from './CreateFeature';
import { EditFeature } from './EditFeature';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <DesignSystemProvider>
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="create" element={<CreateFeature />} />
          <Route path=":documentId" element={<EditFeature />} />
          <Route path="*" element={<Page.Error />} />
        </Routes>
      </DesignSystemProvider>
    </QueryClientProvider>
  );
};

export { App };
