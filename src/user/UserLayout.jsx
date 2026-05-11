// src/user/UserLayout.jsx
import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import UserSidebar from './components/UserSidebar';
import UserTopBar from './components/UserTopBar';
import './user.css';

const PAGE_TITLES = {
  '/user/dashboard': 'Dashboard',
  '/user/medicines': 'Browse Medicines',
  '/user/cart': 'My Cart',
  '/user/prescription': 'Upload Prescription',
  '/user/refills': 'Refill Alerts',
  '/user/guidance': 'Medication Guidance',
  '/user/consult': 'Consult Pharmacist',
  '/user/orders': 'Order History',
  '/user/settings': 'Settings',
};

export default function UserLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Cart count from localStorage
  const cart = JSON.parse(localStorage.getItem('medsense_cart') || '[]');
  const refillCount = 2; // mock

  const pageTitle = PAGE_TITLES[location.pathname] || 'Dashboard';

  return (
    <div className="user-layout">
      <UserSidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(c => !c)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        cartCount={cart.length}
        refillCount={refillCount}
      />
      <main className={`user-main ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <UserTopBar
          onMenuClick={() => setMobileOpen(true)}
          pageTitle={pageTitle}
          cartCount={cart.length}
        />
        <div className="user-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
