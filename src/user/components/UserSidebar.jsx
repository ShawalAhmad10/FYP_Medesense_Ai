// src/user/components/UserSidebar.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Home, ShoppingCart, FileText, Bell, MessageSquare,
  BookOpen, Heart, Settings, LogOut, ChevronLeft,
  ChevronRight, Activity, Sparkles, X
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/user/dashboard', icon: Home },
  { label: 'Browse Medicines', path: '/user/medicines', icon: Sparkles },
  { label: 'My Cart', path: '/user/cart', icon: ShoppingCart, badge: true },
  { label: 'Upload Prescription', path: '/user/prescription', icon: FileText },
  { label: 'Refill Alerts', path: '/user/refills', icon: Bell, badge: true },
  { label: 'Medication Guidance', path: '/user/guidance', icon: BookOpen },
  { label: 'Consult Pharmacist', path: '/user/consult', icon: MessageSquare },
  { label: 'Order History', path: '/user/orders', icon: Heart },
];

const BOTTOM_ITEMS = [
  { label: 'Settings', path: '/user/settings', icon: Settings },
];

export default function UserSidebar({ collapsed, onToggle, mobileOpen, onMobileClose, cartCount = 0, refillCount = 0 }) {
  const navigate = useNavigate();

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onMobileClose}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
              zIndex: 99, display: 'none',
            }}
            className="sidebar-overlay"
          />
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1024px) {
          .sidebar-overlay { display: block !important; }
        }
      `}</style>

      <aside className={`user-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        {/* Logo */}
        <div style={{
          padding: collapsed ? '1.25rem 0.75rem' : '1.25rem 1.5rem',
          display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'space-between',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          minHeight: 64,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', overflow: 'hidden' }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10, flexShrink: 0,
              background: 'linear-gradient(135deg, #0ea5e9, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Activity color="white" size={20} />
            </div>
            {!collapsed && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.05rem', color: 'white', lineHeight: 1.1, whiteSpace: 'nowrap' }}>
                  MedSenseAI
                </div>
                <div style={{ fontSize: '0.6rem', fontWeight: 600, color: 'var(--user-primary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Patient Portal
                </div>
              </motion.div>
            )}
          </div>

          {/* Mobile close button */}
          <button
            onClick={onMobileClose}
            className="mobile-close-btn"
            style={{
              display: 'none', background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)',
              cursor: 'pointer', padding: 4,
            }}
          >
            <X size={20} />
          </button>
          <style>{`@media (max-width: 1024px) { .mobile-close-btn { display: block !important; } }`}</style>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: '0.75rem 0', overflowY: 'auto', overflowX: 'hidden' }}>
          <div style={{ marginBottom: '0.75rem', padding: collapsed ? '0' : '0 1.5rem' }}>
            {!collapsed && (
              <span style={{ fontSize: '0.65rem', fontWeight: 600, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Main Menu
              </span>
            )}
          </div>

          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onMobileClose}
              className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
              style={collapsed ? { justifyContent: 'center', padding: '0.65rem' } : {}}
              title={collapsed ? item.label : undefined}
            >
              <item.icon size={20} style={{ flexShrink: 0 }} />
              {!collapsed && <span>{item.label}</span>}
              {!collapsed && item.badge && item.label === 'My Cart' && cartCount > 0 && (
                <span style={{
                  marginLeft: 'auto', background: 'var(--user-primary)', color: 'white',
                  fontSize: '0.65rem', fontWeight: 700, padding: '0.1rem 0.45rem',
                  borderRadius: 10, minWidth: 18, textAlign: 'center',
                }}>
                  {cartCount}
                </span>
              )}
              {!collapsed && item.badge && item.label === 'Refill Alerts' && refillCount > 0 && (
                <span style={{
                  marginLeft: 'auto', background: 'var(--red)', color: 'white',
                  fontSize: '0.65rem', fontWeight: 700, padding: '0.1rem 0.45rem',
                  borderRadius: 10, minWidth: 18, textAlign: 'center',
                }}>
                  {refillCount}
                </span>
              )}
              {collapsed && item.badge && (item.label === 'My Cart' ? cartCount > 0 : item.label === 'Refill Alerts' && refillCount > 0) && (
                <div className="notification-dot pulse" />
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '0.5rem 0' }}>
          {BOTTOM_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
              style={collapsed ? { justifyContent: 'center', padding: '0.65rem' } : {}}
            >
              <item.icon size={20} style={{ flexShrink: 0 }} />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}

          <button
            onClick={() => {
              localStorage.removeItem('medsense_user');
              navigate('/user/login');
            }}
            className="sidebar-nav-item"
            style={collapsed ? { justifyContent: 'center', padding: '0.65rem' } : {}}
          >
            <LogOut size={20} style={{ flexShrink: 0 }} />
            {!collapsed && <span>Logout</span>}
          </button>

          {/* Collapse toggle — desktop only */}
          <button
            onClick={onToggle}
            className="sidebar-collapse-btn"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: '100%', padding: '0.5rem', background: 'none', border: 'none',
              color: 'rgba(255,255,255,0.3)', cursor: 'pointer', marginTop: '0.25rem',
            }}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
          <style>{`@media (max-width: 1024px) { .sidebar-collapse-btn { display: none !important; } }`}</style>
        </div>
      </aside>
    </>
  );
}
