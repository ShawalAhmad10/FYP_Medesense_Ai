// src/user/pages/UserDashboard.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ShoppingCart, Bell, FileText, MessageSquare,
  TrendingUp, Package, Clock, AlertTriangle,
  ArrowRight, Pill, Heart, Sparkles, ChevronRight
} from 'lucide-react';
import { MEDICINES, getRefillAlerts, getRecommendations, getOrderHistory } from '../../services/userService';

const fadeUp = {
  hidden: { y: 30, opacity: 0 },
  visible: (i = 0) => ({
    y: 0, opacity: 1,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function UserDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('medsense_user') || '{}');
  const refills = getRefillAlerts();
  const recommendations = getRecommendations();
  const orders = getOrderHistory();
  const cart = JSON.parse(localStorage.getItem('medsense_cart') || '[]');

  const urgentRefills = refills.filter(r => r.status === 'urgent' || r.status === 'overdue');
  const greeting = new Date().getHours() < 12 ? 'Good Morning' : new Date().getHours() < 18 ? 'Good Afternoon' : 'Good Evening';

  const quickActions = [
    { label: 'Browse Medicines', icon: Sparkles, path: '/user/medicines', color: '#0ea5e9', bg: '#e0f2fe' },
    { label: 'Upload Prescription', icon: FileText, path: '/user/prescription', color: '#8b5cf6', bg: '#ede9fe' },
    { label: 'Refill Alerts', icon: Bell, path: '/user/refills', color: '#f59e0b', bg: '#fef3c7', badge: urgentRefills.length },
    { label: 'Consult Pharmacist', icon: MessageSquare, path: '/user/consult', color: '#10b981', bg: '#d1fae5' },
  ];

  const stats = [
    { label: 'Active Medications', value: '4', icon: Pill, color: '#0ea5e9', trend: null },
    { label: 'Cart Items', value: cart.length.toString(), icon: ShoppingCart, color: '#8b5cf6', trend: null },
    { label: 'Pending Refills', value: urgentRefills.length.toString(), icon: Clock, color: '#f59e0b', trend: 'urgent' },
    { label: 'Orders This Month', value: orders.filter(o => o.date >= '2026-05-01').length.toString(), icon: Package, color: '#10b981', trend: null },
  ];

  return (
    <div>
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          background: 'linear-gradient(135deg, #0c1222 0%, #1a2332 40%, #0ea5e9 100%)',
          borderRadius: 'var(--radius-card)',
          padding: '2rem 2.5rem',
          marginBottom: '1.75rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative elements */}
        <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(14,165,233,0.15)' }} />
        <div style={{ position: 'absolute', bottom: -20, right: 100, width: 100, height: 100, borderRadius: '50%', background: 'rgba(6,182,212,0.1)' }} />
        <div style={{ position: 'absolute', top: '20%', right: '15%', width: 80, height: 80, backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1.5px, transparent 1.5px)', backgroundSize: '12px 12px' }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)', margin: 0, fontWeight: 400 }}>{greeting},</p>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: '1.65rem', color: 'white', margin: '0.25rem 0 0.5rem',
          }}>
            {user.name || 'Welcome Back'} 👋
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.6)', margin: 0, maxWidth: 480, lineHeight: 1.6 }}>
            Your health companion is ready. Check your medications, refill alerts, and browse AI-powered recommendations.
          </p>

          {urgentRefills.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              onClick={() => navigate('/user/refills')}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)',
                borderRadius: 10, padding: '0.5rem 1rem', marginTop: '1rem',
                cursor: 'pointer', transition: 'background 0.2s',
              }}
            >
              <AlertTriangle size={16} color="#fbbf24" />
              <span style={{ fontSize: '0.82rem', color: '#fbbf24', fontWeight: 600 }}>
                {urgentRefills.length} medication{urgentRefills.length > 1 ? 's' : ''} need{urgentRefills.length === 1 ? 's' : ''} refilling
              </span>
              <ChevronRight size={14} color="#fbbf24" />
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1.75rem' }}>
        {quickActions.map((action, i) => (
          <motion.div
            key={action.label}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={i}
            whileHover={{ y: -4, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}
            onClick={() => navigate(action.path)}
            style={{
              background: 'white', borderRadius: 'var(--radius-card)',
              border: '1px solid var(--gray-200)', padding: '1.25rem',
              cursor: 'pointer', transition: 'all 0.3s ease', position: 'relative',
            }}
          >
            <div style={{
              width: 44, height: 44, borderRadius: 12, background: action.bg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '0.75rem',
            }}>
              <action.icon size={22} color={action.color} />
            </div>
            <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--navy)', marginBottom: '0.2rem' }}>
              {action.label}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>
              {action.label === 'Browse Medicines' && `${MEDICINES.length} available`}
              {action.label === 'Upload Prescription' && 'OCR powered'}
              {action.label === 'Refill Alerts' && `${urgentRefills.length} urgent`}
              {action.label === 'Consult Pharmacist' && 'Get expert advice'}
            </div>
            {action.badge > 0 && (
              <span style={{
                position: 'absolute', top: 12, right: 12,
                background: '#f59e0b', color: 'white', fontSize: '0.6rem',
                fontWeight: 700, padding: '0.1rem 0.4rem', borderRadius: 8,
              }}>
                {action.badge}
              </span>
            )}
          </motion.div>
        ))}
      </div>

      <style>{`@media (max-width: 900px) { div[style*="grid-template-columns: repeat(4"] { grid-template-columns: repeat(2, 1fr) !important; } }`}</style>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1.75rem' }}>
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={i + 4}
            className="user-metric-card"
            style={{ '--bg-color': stat.color }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--gray-400)', margin: 0, fontWeight: 500 }}>{stat.label}</p>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.75rem', color: 'var(--navy)', margin: '0.25rem 0 0' }}>
                  {stat.value}
                </h3>
              </div>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: `${stat.color}15`, display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <stat.icon size={20} color={stat.color} />
              </div>
            </div>
            {stat.trend === 'urgent' && (
              <span className="badge badge-warning" style={{ marginTop: '0.5rem' }}>
                <AlertTriangle size={10} /> Needs attention
              </span>
            )}
          </motion.div>
        ))}
      </div>

      <style>{`@media (max-width: 900px) { div[style*="repeat(4, 1fr)"] { grid-template-columns: repeat(2, 1fr) !important; } }`}</style>

      {/* Bottom Grid: Recommendations + Refills */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.5rem' }}>
        {/* AI Recommendations */}
        <motion.div
          variants={fadeUp} initial="hidden" animate="visible" custom={8}
          className="user-card"
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={18} color="var(--user-primary)" />
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--navy)', margin: 0 }}>
                AI Recommendations
              </h3>
            </div>
            <button onClick={() => navigate('/user/medicines')} style={{ background: 'none', border: 'none', color: 'var(--user-primary)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
              View All <ArrowRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {recommendations.slice(0, 3).map((rec) => {
              const med = MEDICINES.find(m => m.id === rec.medicineId);
              if (!med) return null;
              return (
                <motion.div
                  key={rec.id}
                  whileHover={{ x: 4 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '1rem',
                    padding: '0.75rem', borderRadius: 12, border: '1px solid var(--gray-100)',
                    cursor: 'pointer', transition: 'all 0.2s',
                  }}
                  onClick={() => navigate('/user/medicines')}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 10,
                    background: 'linear-gradient(135deg, #e0f2fe, #cffafe)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <Pill size={20} color="var(--user-primary)" />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--navy)' }}>{med.name}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--gray-400)' }}>{rec.reason}</div>
                  </div>
                  <div style={{
                    fontSize: '0.7rem', fontWeight: 700, color: 'var(--user-primary)',
                    background: 'var(--user-primary-light)', padding: '0.2rem 0.5rem',
                    borderRadius: 6,
                  }}>
                    {rec.confidence}% match
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Upcoming Refills */}
        <motion.div
          variants={fadeUp} initial="hidden" animate="visible" custom={9}
          className="user-card"
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Bell size={18} color="#f59e0b" />
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--navy)', margin: 0 }}>
                Refill Reminders
              </h3>
            </div>
            <button onClick={() => navigate('/user/refills')} style={{ background: 'none', border: 'none', color: 'var(--user-primary)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
              View All <ArrowRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {refills.slice(0, 4).map((refill) => (
              <div
                key={refill.id}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '0.65rem 0.75rem', borderRadius: 10,
                  background: refill.status === 'overdue' ? 'rgba(239,68,68,0.04)' : refill.status === 'urgent' ? 'rgba(245,158,11,0.04)' : 'var(--gray-100)',
                  border: `1px solid ${refill.status === 'overdue' ? 'rgba(239,68,68,0.15)' : refill.status === 'urgent' ? 'rgba(245,158,11,0.15)' : 'transparent'}`,
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.82rem', color: 'var(--navy)' }}>{refill.name}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--gray-400)' }}>{refill.dosage}</div>
                </div>
                <span className={`badge ${refill.status === 'overdue' ? 'badge-danger' : refill.status === 'urgent' ? 'badge-warning' : refill.status === 'upcoming' ? 'badge-info' : 'badge-success'}`}>
                  {refill.status === 'overdue' ? 'Overdue' : refill.daysRemaining === 0 ? 'Today' : `${refill.daysRemaining}d left`}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`@media (max-width: 900px) { div[style*="1.2fr 1fr"] { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
