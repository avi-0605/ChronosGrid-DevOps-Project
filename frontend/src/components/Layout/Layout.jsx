import React from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const Layout = ({ children, onSearchClick }) => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  if (isLanding) {
    return <>{children}</>;
  }

  return (
    <div className="layout-container flex">
      <Sidebar />
      <div className="layout-content flex flex-column flex-grow">
        <Topbar onSearchClick={onSearchClick} />
        <main className="main-content-scrollable flex-grow animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
