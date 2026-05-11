// src/user/components/UserTopBar.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Search, Bell, Menu, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function UserTopBar({ onMenuClick, pageTitle, cartCount = 0 }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('medsense_user') || '{}');

  return (
    <header className="user-topbar">
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={onMenuClick}
          className="mobile-menu-btn"
          style={{
            display: 'none', background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--gray-600)', padding: 4,
          }}
        >
          <Menu size={22} />
        </button>
        <style>{`@media (max-width: 1024px) { .mobile-menu-btn { display: block !important; } }`}</style>

        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontWeight: 700,
            fontSize: '1.15rem', color: 'var(--navy)', margin: 0,
          }}>
            {pageTitle || 'Dashboard'}
          </h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--gray-400)', margin: 0, fontWeight: 400 }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Center search — desktop */}
      <div className="user-search topbar-search">
        <Search size={16} color="var(--gray-400)" />
        <input type="text" placeholder="Search medicines, orders..." />
      </div>
      <style>{`@media (max-width: 768px) { .topbar-search { display: none !important; } }`}</style>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {/* Cart shortcut */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/user/cart')}
          style={{
            position: 'relative', background: 'none', border: 'none',
            cursor: 'pointer', color: 'var(--gray-600)', padding: 6,
            borderRadius: 8,
          }}
        >
          <ShoppingCart size={20} />
          {cartCount > 0 && (
            <span style={{
              position: 'absolute', top: 0, right: 0,
              background: 'var(--user-primary)', color: 'white',
              fontSize: '0.6rem', fontWeight: 700, width: 16, height: 16,
              borderRadius: '50%', display: 'flex', alignItems: 'center',
              justifyContent: 'center', border: '2px solid white',
            }}>
              {cartCount}
            </span>
          )}
        </motion.button>

        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            position: 'relative', background: 'none', border: 'none',
            cursor: 'pointer', color: 'var(--gray-600)', padding: 6,
            borderRadius: 8,
          }}
        >
          <Bell size={20} />
          <div className="notification-dot pulse" />
        </motion.button>

        {/* Divider */}
        <div style={{ width: 1, height: 28, background: 'var(--gray-200)' }} />

        {/* User avatar */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer',
            padding: '0.3rem 0.6rem 0.3rem 0.3rem', borderRadius: 12,
            transition: 'background 0.2s',
          }}
          onClick={() => navigate('/user/settings')}
        >
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: 'linear-gradient(135deg, var(--user-primary), var(--user-accent))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.85rem',
          }}>
            {(user.name || 'U').charAt(0).toUpperCase()}
          </div>
          <div className="user-name-topbar">
            <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.2 }}>
              {user.name || 'User'}
            </div>
            <div style={{ fontSize: '0.68rem', color: 'var(--gray-400)' }}>Patient</div>
          </div>
          <style>{`@media (max-width: 640px) { .user-name-topbar { display: none; } }`}</style>
        </motion.div>
      </div>
    </header>
  );
}
