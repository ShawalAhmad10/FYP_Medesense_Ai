import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Eye, EyeOff, Phone, ArrowRight, AlertCircle, Activity } from 'lucide-react';
import Button from '../../components/common/Button';
import { useUserAuth } from '../../hooks/useUserAuth';

export default function UserRegister() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { register, isLoading } = useUserAuth();

  const update = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: null }));
  };

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 6) errs.password = 'Min 6 characters';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    return errs;
  }

  async function handleSubmit() {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    await register(form);
    navigate('/user/dashboard');
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100vw', fontFamily: 'var(--font-body)' }}>
      <div className="brand-panel" style={{
        flex: 1, background: 'linear-gradient(145deg, #0c4a6e 0%, #0ea5e9 45%, #06b6d4 100%)',
        position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', padding: '3rem 4rem',
      }}>
        <style>{`@media (max-width: 768px) { .brand-panel { display: none !important; } }`}</style>
        <Activity color="white" size={48} style={{ marginBottom: '1.5rem' }} />
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'white', fontSize: '1.6rem', textAlign: 'center', marginBottom: '0.5rem' }}>Join MedSenseAI</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', maxWidth: 300, lineHeight: 1.6 }}>Your smart medication companion with AI-powered drug interaction alerts and prescription scanning.</p>
      </div>

      <div style={{ flex: 1, background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 3rem', overflowY: 'auto' }}>
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} style={{ width: '100%', maxWidth: 400 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.6rem', color: 'var(--navy)', marginBottom: '0.3rem' }}>Create Account</h1>
          <p style={{ fontWeight: 300, color: 'var(--gray-600)', fontSize: '0.85rem', marginBottom: '2rem' }}>Start managing your health with AI</p>

          {[
            { key: 'name', label: 'Full Name', type: 'text', icon: User, ph: 'Your full name' },
            { key: 'email', label: 'Email', type: 'email', icon: Mail, ph: 'email@example.com' },
            { key: 'phone', label: 'Phone (Optional)', type: 'tel', icon: Phone, ph: '+92 300 1234567' },
            { key: 'password', label: 'Password', type: 'password', icon: Lock, ph: '••••••••' },
            { key: 'confirmPassword', label: 'Confirm Password', type: 'password', icon: Lock, ph: '••••••••' },
          ].map(({ key, label, type, icon: Icon, ph }) => (
            <div className="auth-field" key={key}>
              <label className="auth-label">{label}</label>
              <div style={{ position: 'relative' }}>
                <Icon size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
                <input className={`auth-input ${errors[key] ? 'error' : ''}`} type={type.includes('password') ? (showPassword ? 'text' : type) : type} placeholder={ph} style={{ paddingLeft: '2.5rem' }} value={form[key]} onChange={e => update(key, e.target.value)} />
                {key === 'password' && <button type="button" onClick={() => setShowPassword(p => !p)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-400)', display: 'flex', padding: 4 }}>{showPassword ? <EyeOff size={16}/> : <Eye size={16}/>}</button>}
              </div>
              {errors[key] && <p className="auth-error-msg"><AlertCircle size={12}/>{errors[key]}</p>}
            </div>
          ))}

          <Button variant="primary" size="lg" loading={isLoading} icon={ArrowRight} iconPosition="right" onClick={handleSubmit} style={{ width: '100%', marginBottom: '1rem', background: 'var(--user-primary)' }}>Create Account</Button>
          <p style={{ textAlign: 'center', fontSize: '0.82rem', color: 'var(--gray-600)' }}>Already have an account? <Link to="/user/login" style={{ color: 'var(--user-primary)', fontWeight: 500, marginLeft: 4, textDecoration: 'none' }}>Sign In →</Link></p>
        </motion.div>
      </div>
    </div>
  );
}
