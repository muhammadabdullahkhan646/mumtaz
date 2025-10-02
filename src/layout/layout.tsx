import React from 'react';
import Sidebar from '../component/Sidebar';
import Header from '../component/Header';
import AppRoutes from '../routes/AppRoutes';

const Layout: React.FC = () => {
  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Header />
        <main className="flex-grow-1 p-4 bg-light">
          <AppRoutes />
        </main>
      </div>
    </div>
  );
};

export default Layout;
