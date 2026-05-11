// src/pages/auth/RoleSelect.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, User, Stethoscope, ArrowRight, Shield, Sparkles, ChevronLeft } from 'lucide-react';

const roles = [
  {
    key: 'user',
    title: 'Patient / User',
    subtitle: 'Manage your health with AI',
    icon: User,
    color: '#0ea5e9',
    gradient: 'linear-gradient(135deg, #0ea5e9, #06b6d4)',
    bgLight: '#e0f2fe',
    features: [
      'Browse & order medicines',
      'Upload prescriptions (OCR)',
      'Drug interaction alerts',
      'Refill reminders',
    ],
    loginPath: '/user/login',
    registerPath: '/user/register',
  },
  {
    key: 'pharmacist',
    title: 'Pharmacist',
    subtitle: 'AI-powered pharmacy management',
    icon: Stethoscope,
    color: '#2563eb',
    gradient: 'linear-gradient(135deg, #1e3a8a, #2563eb)',
    bgLight: '#dbeafe',
    features: [
      'Inventory & sales analytics',
      'Lead scoring & CRM',
      'Prescription review system',
      'Drug interaction detection',
    ],
    loginPath: '/login',
    registerPath: '/register',
  },
];

export default function RoleSelect() {
  const navigate = useNavigate();
  const [hoveredRole, setHoveredRole] = useState(null);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: 'var(--off-white)',
      fontFamily: 'var(--font-body)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background pattern */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(var(--gray-200) 1px, transparent 1px)',
        backgroundSize: '32px 32px', opacity: 0.5, zIndex: 0,
      }} />

      {/* Decorative blobs */}
      <div style={{ position: 'absolute', top: -120, left: -80, width: 300, height: 300, borderRadius: '50%', background: 'rgba(14,165,233,0.06)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -120, right: -80, width: 300, height: 300, borderRadius: '50%', background: 'rgba(37,99,235,0.06)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 800, width: '100%' }}>
        {/* Back to home */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          style={{
            position: 'absolute', top: -40, left: 0,
            display: 'flex', alignItems: 'center', gap: '0.3rem',
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--gray-400)', fontSize: '0.82rem', fontWeight: 500,
            fontFamily: 'var(--font-body)',
          }}
        >
          <ChevronLeft size={16} /> Back to Home
        </motion.button>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.65rem', marginBottom: '1.75rem' }}
        >
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'var(--navy)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <Activity color="var(--blue)" size={24} />
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.25rem', color: 'var(--navy)', lineHeight: 1.1 }}>MedSenseAI</div>
            <div style={{ fontSize: '0.6rem', fontWeight: 600, color: 'var(--blue)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Smart Healthcare Platform</div>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            color: 'var(--navy)', marginBottom: '0.5rem',
          }}
        >
          How would you like to sign in?
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          style={{
            fontSize: '0.92rem', color: 'var(--gray-400)',
            marginBottom: '2.5rem', fontWeight: 300,
          }}
        >
          Select your role to continue to the appropriate portal
        </motion.p>

        {/* Role Cards */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '1.5rem', marginBottom: '2rem',
        }}>
          {roles.map((role, i) => {
            const Icon = role.icon;
            const isHovered = hoveredRole === role.key;
            return (
              <motion.div
                key={role.key}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onHoverStart={() => setHoveredRole(role.key)}
                onHoverEnd={() => setHoveredRole(null)}
                style={{
                  background: 'white',
                  borderRadius: 'var(--radius-card)',
                  border: isHovered ? `2px solid ${role.color}` : '2px solid var(--gray-200)',
                  padding: '2rem 1.75rem',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s, box-shadow 0.3s, transform 0.3s',
                  boxShadow: isHovered ? `0 16px 48px ${role.color}20` : '0 2px 12px rgba(0,0,0,0.04)',
                  transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                }}
                onClick={() => navigate(role.loginPath)}
              >
                {/* Top gradient line */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 4,
                  background: role.gradient,
                  opacity: isHovered ? 1 : 0,
                  transition: 'opacity 0.3s',
                }} />

                {/* Corner blob */}
                <div style={{
                  position: 'absolute', top: -30, right: -30,
                  width: 100, height: 100, borderRadius: '50%',
                  background: role.bgLight, opacity: isHovered ? 0.6 : 0.3,
                  transition: 'opacity 0.3s',
                }} />

                {/* Icon */}
                <motion.div
                  animate={isHovered ? { scale: 1.05, rotate: 3 } : { scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  style={{
                    width: 60, height: 60, borderRadius: 16,
                    background: role.gradient,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: '1.25rem',
                    boxShadow: isHovered ? `0 8px 24px ${role.color}30` : 'none',
                    transition: 'box-shadow 0.3s',
                  }}
                >
                  <Icon size={28} color="white" />
                </motion.div>

                <h3 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 800,
                  fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '0.25rem',
                }}>
                  {role.title}
                </h3>
                <p style={{
                  fontSize: '0.82rem', color: 'var(--gray-400)',
                  marginBottom: '1.25rem', fontWeight: 400,
                }}>
                  {role.subtitle}
                </p>

                {/* Feature list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.5rem' }}>
                  {role.features.map((feat, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{
                        width: 16, height: 16, borderRadius: '50%', flexShrink: 0,
                        background: role.bgLight,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke={role.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <span style={{ fontSize: '0.78rem', color: 'var(--gray-600)', fontWeight: 400 }}>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.div
                  animate={isHovered ? { y: 0, opacity: 1 } : { y: 0, opacity: 1 }}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    gap: '0.5rem', width: '100%', padding: '0.75rem',
                    borderRadius: 'var(--radius-btn)',
                    background: isHovered ? role.gradient : role.bgLight,
                    color: isHovered ? 'white' : role.color,
                    fontWeight: 600, fontSize: '0.88rem',
                    transition: 'all 0.3s ease',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  Continue as {role.key === 'user' ? 'Patient' : 'Pharmacist'}
                  <motion.span
                    animate={isHovered ? { x: [0, 4, 0] } : { x: 0 }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <ArrowRight size={16} />
                  </motion.span>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <style>{`@media (max-width: 640px) { div[style*="repeat(2, 1fr)"] { grid-template-columns: 1fr !important; } }`}</style>

        {/* Bottom security note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '0.5rem', marginTop: '0.5rem',
          }}
        >
          <Shield size={14} color="var(--gray-400)" />
          <span style={{ fontSize: '0.75rem', color: 'var(--gray-400)', fontWeight: 400 }}>
            HIPAA Compliant · 256-bit SSL Encryption · Your data is secure
          </span>
        </motion.div>
      </div>
    </div>
  );
}
