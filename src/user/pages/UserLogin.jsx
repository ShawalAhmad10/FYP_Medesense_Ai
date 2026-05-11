// src/user/pages/UserLogin.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle, Activity, Heart, Pill, Shield } from 'lucide-react';
import Button from '../../components/common/Button';
import { useUserAuth } from '../../hooks/useUserAuth';
import { useToast } from '../../hooks/useToast';

export default function UserLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [shake, setShake] = useState(false);
  const navigate = useNavigate();
  const { login, isLoading } = useUserAuth();
  const { showToast } = useToast();

  function validate() {
    const errs = {};
    if (!email) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Invalid email format';
    if (!password) errs.password = 'Password is required';
    return errs;
  }

  async function handleSubmit() {
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      setShake(true);
      setTimeout(() => setShake(false), 600);
      return;
    }
    try {
      await login(email, password);
      navigate('/user/dashboard');
    } catch (err) {
      showToast({ type: 'error', message: err.message || 'Invalid credentials' });
    }
  }

  const features = [
    'AI-powered drug interaction alerts',
    'Upload & scan prescriptions instantly',
    'Smart refill reminders & tracking'
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100vw', fontFamily: 'var(--font-body)' }}>
      {/* Left Panel */}
      <div className="brand-panel" style={{
        flex: 1, background: 'linear-gradient(145deg, #0c4a6e 0%, #0ea5e9 45%, #06b6d4 100%)',
        position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', padding: '3rem 4rem',
      }}>
        <style>{`@media (max-width: 768px) { .brand-panel { display: none !important; } }`}</style>

        {/* Decorative */}
        <div style={{ position: 'absolute', top: -50, right: -50, width: 280, height: 280, border: '2px solid rgba(255,255,255,0.12)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -30, left: -30, width: 120, height: 120, border: '2px solid rgba(255,255,255,0.12)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '10%', right: '15%', width: 100, height: 100, backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 2px, transparent 2px)', backgroundSize: '16px 16px', pointerEvents: 'none' }} />

        {/* Logo */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Activity color="white" size={32} />
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'white', fontSize: '1.4rem', margin: 0, lineHeight: 1 }}>MedSenseAI</h2>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.65)', margin: 0, fontWeight: 600, letterSpacing: '0.05em' }}>Patient Portal</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 1, marginTop: '2rem' }}>
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 0.5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              background: 'white', borderRadius: 16, padding: '1.25rem 1.5rem',
              boxShadow: '0 24px 64px rgba(0,0,0,0.25)', maxWidth: 320, marginBottom: '2.5rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--gray-600)', fontWeight: 600 }}>Your Health Score</div>
              <Heart size={16} color="#ef4444" />
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2rem', color: 'var(--navy)' }}>92</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--green)', fontWeight: 600 }}>+5%</span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.7rem', background: 'rgba(16,185,129,0.1)', color: '#059669', padding: '0.2rem 0.5rem', borderRadius: 4, fontWeight: 600 }}>All Clear</span>
              <span style={{ fontSize: '0.7rem', background: 'var(--user-primary-light)', color: 'var(--user-primary)', padding: '0.2rem 0.5rem', borderRadius: 4, fontWeight: 600 }}>4 Medications</span>
            </div>
          </motion.div>

          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'white', fontSize: '1.4rem', marginBottom: '0.5rem' }}>
            Your Health, Simplified
          </h2>
          <p style={{ fontWeight: 300, color: 'rgba(255,255,255,0.7)', marginBottom: '2rem' }}>
            Smart medication management powered by AI
          </p>

          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.15 + 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.6rem' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" />
                <motion.path d="M9 12l2 2 4-4" stroke="white" style={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: i * 0.15 + 0.8 }} />
              </svg>
              <span style={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.875rem', fontWeight: 300 }}>{feature}</span>
            </motion.div>
          ))}
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', textDecoration: 'none' }}>
            Are you a pharmacist? Sign in here →
          </Link>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div style={{ flex: 1, background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem' }}>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ width: '100%', maxWidth: 400 }}
        >
          <div className="mobile-logo" style={{ display: 'none', marginBottom: '2rem', alignItems: 'center', gap: '0.5rem' }}>
            <Activity color="var(--user-primary)" size={28} />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', color: 'var(--navy)' }}>MedSenseAI</span>
          </div>
          <style>{`@media (max-width: 768px) { .mobile-logo { display: flex !important; } }`}</style>

          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.8rem', color: 'var(--navy)', marginBottom: '0.5rem' }}>
            Welcome Back!
          </h1>
          <p style={{ fontWeight: 300, color: 'var(--gray-600)', fontSize: '0.875rem', marginBottom: '2.5rem' }}>
            Sign in to your patient account
          </p>

          <div className="auth-field">
            <label className="auth-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
              <input
                className={`auth-input ${errors.email ? 'error' : ''}`}
                type="email" placeholder="email@example.com"
                style={{ paddingLeft: '2.5rem' }}
                value={email} onChange={e => { setEmail(e.target.value); if (errors.email) setErrors({ ...errors, email: null }); }}
              />
            </div>
            {errors.email && <p className="auth-error-msg"><AlertCircle size={12}/>{errors.email}</p>}
          </div>

          <div className="auth-field">
            <label className="auth-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
              <input
                className={`auth-input ${errors.password ? 'error' : ''}`}
                type={showPassword ? 'text' : 'password'} placeholder="••••••••••••"
                style={{ paddingLeft: '2.5rem', paddingRight: '2.75rem' }}
                value={password} onChange={e => { setPassword(e.target.value); if (errors.password) setErrors({ ...errors, password: null }); }}
              />
              <button type="button" onClick={() => setShowPassword(p => !p)}
                style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-400)', display: 'flex', padding: 4 }}>
                {showPassword ? <EyeOff size={16}/> : <Eye size={16}/>}
              </button>
            </div>
            {errors.password && <p className="auth-error-msg"><AlertCircle size={12}/>{errors.password}</p>}
          </div>

          <motion.div animate={shake ? { x: [0, -8, 8, -5, 5, 0] } : {}} transition={{ duration: 0.4 }}>
            <Button
              variant="primary" size="lg" loading={isLoading}
              icon={ArrowRight} iconPosition="right"
              onClick={handleSubmit}
              style={{ width: '100%', marginBottom: '1.25rem', background: 'var(--user-primary)' }}
            >
              Sign In
            </Button>
          </motion.div>

          <p style={{ textAlign: 'center', fontSize: '0.82rem', color: 'var(--gray-600)', marginTop: '1.5rem' }}>
            Don't have an account?
            <Link to="/user/register" style={{ color: 'var(--user-primary)', fontWeight: 500, marginLeft: 4, textDecoration: 'none' }}>
              Create Account →
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
