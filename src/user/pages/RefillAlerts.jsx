// src/user/pages/RefillAlerts.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Bell, Clock, AlertTriangle, Check, ShoppingCart,
  Calendar, Pill, ChevronRight, RefreshCw, Plus
} from 'lucide-react';
import { getRefillAlerts, MEDICINES } from '../../services/userService';

export default function RefillAlerts() {
  const navigate = useNavigate();
  const refills = getRefillAlerts();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? refills : refills.filter(r => r.status === filter);

  const statusConfig = {
    overdue: { label: 'Overdue', color: '#dc2626', bg: 'rgba(239,68,68,0.06)', border: 'rgba(239,68,68,0.15)', icon: AlertTriangle },
    urgent: { label: 'Urgent', color: '#d97706', bg: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.15)', icon: Clock },
    upcoming: { label: 'Upcoming', color: '#0ea5e9', bg: 'rgba(14,165,233,0.06)', border: 'rgba(14,165,233,0.15)', icon: Calendar },
    scheduled: { label: 'Scheduled', color: '#10b981', bg: 'rgba(16,185,129,0.06)', border: 'rgba(16,185,129,0.15)', icon: Check },
  };

  const addRefillToCart = (refill) => {
    const med = MEDICINES.find(m => m.id === refill.medicineId);
    if (!med) return;
    const cart = JSON.parse(localStorage.getItem('medsense_cart') || '[]');
    if (!cart.some(c => c.id === med.id)) {
      cart.push({ id: med.id, name: med.name, price: med.price, qty: 1, generic: med.generic, requiresPrescription: med.requiresPrescription });
      localStorage.setItem('medsense_cart', JSON.stringify(cart));
    }
    navigate('/user/cart');
  };

  const filters = [
    { key: 'all', label: 'All Refills', count: refills.length },
    { key: 'overdue', label: 'Overdue', count: refills.filter(r => r.status === 'overdue').length },
    { key: 'urgent', label: 'Urgent', count: refills.filter(r => r.status === 'urgent').length },
    { key: 'upcoming', label: 'Upcoming', count: refills.filter(r => r.status === 'upcoming').length },
    { key: 'scheduled', label: 'Scheduled', count: refills.filter(r => r.status === 'scheduled').length },
  ];

  return (
    <div>
      {/* Alert Banner for overdue */}
      {refills.some(r => r.status === 'overdue') && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.75rem',
            padding: '1rem 1.25rem', background: 'rgba(239,68,68,0.06)',
            border: '1px solid rgba(239,68,68,0.15)', borderRadius: 'var(--radius-card)',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: 'rgba(239,68,68,0.1)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <AlertTriangle size={22} color="#dc2626" />
          </div>
          <div style={{ flex: 1 }}>
            <span style={{ fontWeight: 600, fontSize: '0.88rem', color: '#991b1b' }}>
              Overdue Medication Alert
            </span>
            <p style={{ fontSize: '0.78rem', color: '#b91c1c', margin: '0.15rem 0 0', opacity: 0.85 }}>
              You have {refills.filter(r => r.status === 'overdue').length} medication(s) past their refill date. Refill now to avoid gaps in your treatment.
            </p>
          </div>
          <button
            className="btn-user-primary"
            onClick={() => setFilter('overdue')}
            style={{ background: '#dc2626', whiteSpace: 'nowrap', fontSize: '0.82rem' }}
          >
            View Overdue
          </button>
        </motion.div>
      )}

      {/* Filters */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', overflowX: 'auto' }}>
        {filters.map(f => (
          <motion.button
            key={f.key}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter(f.key)}
            style={{
              padding: '0.4rem 0.85rem', borderRadius: 'var(--radius-full)',
              border: filter === f.key ? '1.5px solid var(--user-primary)' : '1.5px solid var(--gray-200)',
              background: filter === f.key ? 'var(--user-primary-light)' : 'white',
              color: filter === f.key ? 'var(--user-primary-dark)' : 'var(--gray-600)',
              fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
              fontFamily: 'var(--font-body)', display: 'flex', alignItems: 'center', gap: '0.4rem',
              whiteSpace: 'nowrap',
            }}
          >
            {f.label}
            {f.count > 0 && (
              <span style={{
                background: filter === f.key ? 'var(--user-primary)' : 'var(--gray-200)',
                color: filter === f.key ? 'white' : 'var(--gray-600)',
                fontSize: '0.65rem', fontWeight: 700, padding: '0.05rem 0.4rem',
                borderRadius: 8,
              }}>
                {f.count}
              </span>
            )}
          </motion.button>
        ))}
      </div>

      {/* Refill Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {filtered.map((refill, i) => {
          const config = statusConfig[refill.status];
          const StatusIcon = config.icon;

          return (
            <motion.div
              key={refill.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="user-card"
              style={{
                borderLeft: `4px solid ${config.color}`,
                padding: '1.25rem 1.5rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                    background: config.bg, border: `1px solid ${config.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Pill size={22} color={config.color} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <h4 style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--navy)', margin: 0 }}>
                        {refill.name}
                      </h4>
                      <span className={`badge ${refill.status === 'overdue' ? 'badge-danger' : refill.status === 'urgent' ? 'badge-warning' : refill.status === 'upcoming' ? 'badge-info' : 'badge-success'}`}>
                        <StatusIcon size={10} />
                        {config.label}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--gray-400)', margin: '0.2rem 0 0' }}>
                      {refill.dosage} · Qty: {refill.quantity}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{
                      fontFamily: 'var(--font-display)', fontWeight: 800,
                      fontSize: refill.daysRemaining === 0 ? '1.1rem' : '1.4rem',
                      color: config.color,
                    }}>
                      {refill.status === 'overdue' ? 'Overdue' : refill.daysRemaining === 0 ? 'Today' : `${refill.daysRemaining}d`}
                    </div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--gray-400)', fontWeight: 500 }}>
                      {refill.status === 'overdue' ? 'Past due' : 'Remaining'}
                    </div>
                  </div>

                  {/* Progress ring */}
                  <div style={{ position: 'relative', width: 44, height: 44 }}>
                    <svg width="44" height="44" viewBox="0 0 44 44">
                      <circle cx="22" cy="22" r="18" fill="none" stroke="var(--gray-100)" strokeWidth="4" />
                      <circle
                        cx="22" cy="22" r="18" fill="none" stroke={config.color} strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 18}`}
                        strokeDashoffset={`${2 * Math.PI * 18 * (1 - Math.max(0, refill.daysRemaining) / 30)}`}
                        transform="rotate(-90 22 22)"
                        style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                      />
                    </svg>
                    <div style={{
                      position: 'absolute', inset: 0, display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                    }}>
                      <StatusIcon size={16} color={config.color} />
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => addRefillToCart(refill)}
                    className="btn-user-primary"
                    style={{ fontSize: '0.82rem', padding: '0.5rem 1rem' }}
                  >
                    <RefreshCw size={16} /> Refill Now
                  </motion.button>
                </div>
              </div>

              {/* Timeline info */}
              <div style={{
                display: 'flex', gap: '2rem', marginTop: '0.75rem', paddingTop: '0.75rem',
                borderTop: '1px solid var(--gray-100)', flexWrap: 'wrap',
              }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>
                  <Calendar size={12} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />
                  Last purchased: {refill.lastPurchased}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>
                  <Clock size={12} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />
                  Supply: {refill.quantity} units
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <Check size={48} color="var(--gray-200)" style={{ marginBottom: '0.75rem' }} />
          <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--gray-400)', fontWeight: 600 }}>No refills in this category</h3>
        </div>
      )}
    </div>
  );
}
