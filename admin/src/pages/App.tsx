import { Page } from '@strapi/strapi/admin';
import { DesignSystemProvider } from '@strapi/design-system';
import { Routes, Route } from 'react-router-dom';

import { HomePage } from './HomePage';
import { NewCronJobPage } from './NewCronJobPage';
import { EditCronJobPage } from './EditCronJobPage';
import { CronJobDetails } from '../components/CronJobDetails';

const App = () => {
  return (
    <DesignSystemProvider>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="cron-jobs/create" element={<NewCronJobPage />} />
        <Route path="cron-jobs/edit/:id" element={<EditCronJobPage />} />
        <Route path="cron-jobs/:id" element={<CronJobDetails />} />
        <Route path="*" element={<Page.Error />} />
      </Routes>
    </DesignSystemProvider>
  );
};

export { App };
