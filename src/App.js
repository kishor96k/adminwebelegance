import React from 'react';
import { Routes, Route } from 'react-router-dom';
import routes from './routes';
import AdminLayout from './layout/adminlayout';

function App() {
  return (
    <AdminLayout>
      <Routes>
        {routes.map((route, index) => (
          <Route key={index} path={route.path} element={<route.component />} />
        ))}
      </Routes>
    </AdminLayout>
  );
}

export default App;
