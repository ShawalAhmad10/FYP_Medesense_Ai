import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Bell, Shield, Save, Check, Camera } from 'lucide-react';

export default function UserSettings() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('medsense_user') || '{}'));
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState({ refillAlerts: true, orderUpdates: true, recommendations: true, promotions: false });

  const handleSave = () => {
    localStorage.setItem('medsense_user', JSON.stringify(user));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      {/* Profile Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="user-card" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--navy)', marginBottom: '1.25rem' }}>Profile Information</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ width: 72, height: 72, borderRadius: 16, background: 'linear-gradient(135deg, var(--user-primary), var(--user-accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem' }}>
              {(user.name || 'U').charAt(0)}
            </div>
            <button style={{ position: 'absolute', bottom: -4, right: -4, width: 28, height: 28, borderRadius: 8, background: 'white', border: '2px solid var(--gray-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--gray-500)' }}>
              <Camera size={14} />
            </button>
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--navy)' }}>{user.name || 'User'}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--gray-400)' }}>{user.email}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--gray-400)', marginTop: 2 }}>Member since {user.joinedAt}</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {[
            { key: 'name', label: 'Full Name', icon: User, type: 'text' },
            { key: 'email', label: 'Email', icon: Mail, type: 'email' },
            { key: 'phone', label: 'Phone', icon: Phone, type: 'tel' },
          ].map(field => (
            <div key={field.key} style={{ gridColumn: field.key === 'phone' ? 'span 2' : undefined }}>
              <label className="auth-label">{field.label}</label>
              <div style={{ position: 'relative' }}>
                <field.icon size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
                <input className="auth-input" type={field.type} value={user[field.key] || ''} onChange={e => setUser({ ...user, [field.key]: e.target.value })} style={{ paddingLeft: '2.5rem' }} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="user-card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <Bell size={18} color="var(--user-primary)" />
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--navy)', margin: 0 }}>Notifications</h3>
        </div>
        {Object.entries(notifications).map(([key, val]) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0', borderBottom: '1px solid var(--gray-100)' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--gray-600)', textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1')}</span>
            <label style={{ position: 'relative', width: 44, height: 24, cursor: 'pointer' }}>
              <input type="checkbox" checked={val} onChange={e => setNotifications({ ...notifications, [key]: e.target.checked })} style={{ opacity: 0, width: 0, height: 0 }} />
              <span style={{ position: 'absolute', inset: 0, background: val ? 'var(--user-primary)' : 'var(--gray-200)', borderRadius: 12, transition: 'background 0.2s' }}>
                <span style={{ position: 'absolute', width: 18, height: 18, background: 'white', borderRadius: '50%', top: 3, left: val ? 23 : 3, transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.15)' }} />
              </span>
            </label>
          </div>
        ))}
      </motion.div>

      {/* Save */}
      <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} onClick={handleSave} className="btn-user-primary" style={{ width: '100%', padding: '0.85rem', fontSize: '0.92rem' }}>
        {saved ? <><Check size={18} /> Saved Successfully!</> : <><Save size={18} /> Save Changes</>}
      </motion.button>
    </div>
  );
}
