import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { Page } from '@strapi/admin/strapi-admin';

import { PLUGIN_ID } from '../../pluginId';
import { IndexView, EditView } from '../';

export const App = () => {
  return (
    <Routes>
      <Route index element={<IndexView />} />
      <Route path="create" element={<EditView />} />
      <Route path="edit/:id" element={<EditView />} />
      <Route path="clone/:id" element={<EditView />} />
      <Route path="*" element={<Page.NoData />} />
    </Routes>
  );
};

export default App;
