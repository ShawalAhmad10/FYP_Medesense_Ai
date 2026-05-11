// src/user/pages/OrderHistory.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Package, Search, Calendar, FileText, Check,
  Truck, Clock, ChevronDown, ChevronRight, Eye,
  ShoppingCart, RefreshCw, Download
} from 'lucide-react';
import { getOrderHistory } from '../../services/userService';

export default function OrderHistory() {
  const orders = getOrderHistory();
  const [expandedId, setExpandedId] = useState(null);
  const [filter, setFilter] = useState('all');

  const statusConfig = {
    delivered: { label: 'Delivered', icon: Check, color: '#10b981', bg: 'rgba(16,185,129,0.08)' },
    processing: { label: 'Processing', icon: Clock, color: '#f59e0b', bg: 'rgba(245,158,11,0.08)' },
    shipped: { label: 'Shipped', icon: Truck, color: '#0ea5e9', bg: 'rgba(14,165,233,0.08)' },
    cancelled: { label: 'Cancelled', icon: Package, color: '#ef4444', bg: 'rgba(239,68,68,0.08)' },
  };

  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Total Orders', value: orders.length, icon: Package, color: '#0ea5e9' },
          { label: 'Total Spent', value: `₨${totalSpent.toLocaleString()}`, icon: ShoppingCart, color: '#8b5cf6' },
          { label: 'This Month', value: orders.filter(o => o.date >= '2026-05-01').length, icon: Calendar, color: '#10b981' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="user-metric-card"
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--gray-400)', margin: 0, fontWeight: 500 }}>{stat.label}</p>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--navy)', margin: '0.2rem 0 0' }}>
                  {stat.value}
                </h3>
              </div>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: `${stat.color}12`, display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <stat.icon size={20} color={stat.color} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`@media (max-width: 640px) { div[style*="repeat(3, 1fr)"] { grid-template-columns: 1fr !important; } }`}</style>

      {/* Orders List */}
      <div className="user-card" style={{ padding: 0 }}>
        <div style={{
          padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--gray-100)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--navy)', margin: 0 }}>
            Recent Orders
          </h3>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table className="user-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Type</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, i) => {
                const config = statusConfig[order.status];
                const StatusIcon = config.icon;

                return (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <td>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--navy)', fontSize: '0.85rem' }}>
                        #{order.id.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}>
                        {new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </td>
                    <td>
                      <div style={{ maxWidth: 200 }}>
                        {order.items.map((item, j) => (
                          <span key={j} style={{ fontSize: '0.8rem', color: 'var(--gray-600)' }}>
                            {item}{j < order.items.length - 1 ? ', ' : ''}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy)' }}>
                        ₨{order.total.toLocaleString()}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${order.status === 'delivered' ? 'badge-success' : order.status === 'processing' ? 'badge-warning' : 'badge-info'}`}>
                        <StatusIcon size={10} />
                        {config.label}
                      </span>
                    </td>
                    <td>
                      {order.prescription ? (
                        <span className="badge badge-info">
                          <FileText size={10} /> Rx
                        </span>
                      ) : (
                        <span className="badge" style={{ background: 'var(--gray-100)', color: 'var(--gray-500)' }}>
                          OTC
                        </span>
                      )}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.3rem' }}>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          title="Reorder"
                          style={{
                            width: 30, height: 30, borderRadius: 6,
                            border: '1px solid var(--gray-200)', background: 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', color: 'var(--gray-400)',
                          }}
                        >
                          <RefreshCw size={14} />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          title="Download receipt"
                          style={{
                            width: 30, height: 30, borderRadius: 6,
                            border: '1px solid var(--gray-200)', background: 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', color: 'var(--gray-400)',
                          }}
                        >
                          <Download size={14} />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {orders.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <Package size={48} color="var(--gray-200)" style={{ marginBottom: '0.75rem' }} />
            <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--gray-400)', fontWeight: 600 }}>No orders yet</h3>
          </div>
        )}
      </div>
    </div>
  );
}
