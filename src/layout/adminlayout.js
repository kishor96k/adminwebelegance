import React from 'react';
import Sidebar from '../components/sidebar';

function AdminLayout({ children }) {
  return (
    <div className="d-flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-grow-1 p-3" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
        {children}
      </div>
    </div>
  );
}

export default AdminLayout;
