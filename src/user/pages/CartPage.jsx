// src/user/pages/CartPage.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ShoppingCart, Trash2, Plus, Minus, AlertTriangle,
  Shield, ArrowRight, Package, Pill, X, Check, Info
} from 'lucide-react';
import { MEDICINES, checkDrugInteractions } from '../../services/userService';

export default function CartPage() {
  const navigate = useNavigate();
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('medsense_cart') || '[]'));
  const [interactions, setInteractions] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const updateCart = useCallback((newCart) => {
    setCart(newCart);
    localStorage.setItem('medsense_cart', JSON.stringify(newCart));
  }, []);

  useEffect(() => {
    if (cart.length >= 2) {
      setInteractions(checkDrugInteractions(cart));
    } else {
      setInteractions([]);
    }
  }, [cart]);

  const updateQty = (id, delta) => {
    const newCart = cart.map(item =>
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    );
    updateCart(newCart);
  };

  const removeItem = (id) => {
    updateCart(cart.filter(item => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = subtotal > 2000 ? 0 : 150;
  const total = subtotal + deliveryFee;
  const requiresPrescription = cart.some(item => item.requiresPrescription);

  const handleCheckout = () => {
    setShowCheckout(true);
    setTimeout(() => {
      setOrderPlaced(true);
      updateCart([]);
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ textAlign: 'center', padding: '4rem 2rem' }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.2 }}
          style={{
            width: 80, height: 80, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--green), #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.5rem',
          }}
        >
          <Check size={40} color="white" />
        </motion.div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.6rem', color: 'var(--navy)', marginBottom: '0.5rem' }}>
          Order Placed Successfully! 🎉
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--gray-400)', marginBottom: '2rem', maxWidth: 400, margin: '0 auto 2rem' }}>
          Your order has been confirmed and will be delivered soon. You can track it in your order history.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn-user-primary" onClick={() => navigate('/user/orders')}>
            <Package size={18} /> View Orders
          </button>
          <button className="btn-user-outline" onClick={() => { setOrderPlaced(false); navigate('/user/medicines'); }}>
            Continue Shopping
          </button>
        </div>
      </motion.div>
    );
  }

  if (cart.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ textAlign: 'center', padding: '4rem 2rem' }}
      >
        <ShoppingCart size={56} color="var(--gray-200)" style={{ marginBottom: '1rem' }} />
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy)', fontSize: '1.3rem', marginBottom: '0.5rem' }}>
          Your cart is empty
        </h3>
        <p style={{ fontSize: '0.88rem', color: 'var(--gray-400)', marginBottom: '1.5rem' }}>
          Browse our medicines catalog and add items to your cart
        </p>
        <button className="btn-user-primary" onClick={() => navigate('/user/medicines')}>
          <Pill size={18} /> Browse Medicines
        </button>
      </motion.div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '1.5rem', alignItems: 'start' }}>
      <style>{`@media (max-width: 900px) { div[style*="1fr 380px"] { grid-template-columns: 1fr !important; } }`}</style>

      {/* Cart Items */}
      <div>
        {/* Drug Interactions Alert */}
        <AnimatePresence>
          {interactions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{ marginBottom: '1.25rem' }}
            >
              {interactions.map((int, i) => (
                <div key={i} className={`interaction-alert ${int.severity}`} style={{ marginBottom: '0.5rem' }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                    background: int.severity === 'severe' ? 'rgba(239,68,68,0.1)' : int.severity === 'moderate' ? 'rgba(245,158,11,0.1)' : 'rgba(14,165,233,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <AlertTriangle size={18} color={int.severity === 'severe' ? '#dc2626' : int.severity === 'moderate' ? '#d97706' : '#0ea5e9'} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.82rem', color: 'var(--navy)', marginBottom: '0.15rem' }}>
                      {int.severity.charAt(0).toUpperCase() + int.severity.slice(1)} Interaction: {int.medicine1} + {int.medicine2}
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--gray-600)', margin: 0, lineHeight: 1.5 }}>
                      {int.description}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <AnimatePresence>
            {cart.map((item, i) => {
              const med = MEDICINES.find(m => m.id === item.id);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0, padding: 0 }}
                  transition={{ duration: 0.3 }}
                  className="cart-item"
                >
                  {/* Medicine icon */}
                  <div style={{
                    width: 56, height: 56, borderRadius: 12, flexShrink: 0,
                    background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Pill size={24} color="var(--user-primary)" />
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <h4 style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--navy)', margin: 0 }}>
                        {item.name}
                      </h4>
                      {item.requiresPrescription && (
                        <span style={{
                          fontSize: '0.58rem', fontWeight: 700, color: '#dc2626',
                          background: 'rgba(239,68,68,0.08)', padding: '0.1rem 0.35rem',
                          borderRadius: 4,
                        }}>
                          Rx
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--gray-400)', margin: '0.1rem 0' }}>
                      {item.generic} {med ? `· ${med.unit}` : ''}
                    </p>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--user-primary)', fontSize: '0.88rem' }}>
                      ₨{item.price}
                    </span>
                  </div>

                  {/* Quantity */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => updateQty(item.id, -1)}
                      style={{
                        width: 30, height: 30, borderRadius: 8,
                        border: '1px solid var(--gray-200)', background: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', color: 'var(--gray-500)',
                      }}
                    >
                      <Minus size={14} />
                    </motion.button>
                    <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--navy)', minWidth: 24, textAlign: 'center' }}>
                      {item.qty}
                    </span>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => updateQty(item.id, 1)}
                      style={{
                        width: 30, height: 30, borderRadius: 8,
                        border: '1px solid var(--user-primary)', background: 'var(--user-primary-light)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', color: 'var(--user-primary)',
                      }}
                    >
                      <Plus size={14} />
                    </motion.button>
                  </div>

                  {/* Total + Remove */}
                  <div style={{ textAlign: 'right', minWidth: 80 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy)', fontSize: '0.95rem' }}>
                      ₨{item.price * item.qty}
                    </div>
                    <motion.button
                      whileHover={{ color: '#dc2626' }}
                      onClick={() => removeItem(item.id)}
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: 'var(--gray-400)', padding: 2, marginTop: 4,
                      }}
                    >
                      <Trash2 size={14} />
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Order Summary */}
      <div className="user-card" style={{ position: 'sticky', top: 80 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--navy)', marginBottom: '1.25rem' }}>
          Order Summary
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--gray-500)' }}>Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items)</span>
            <span style={{ fontWeight: 600, color: 'var(--navy)' }}>₨{subtotal.toLocaleString()}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--gray-500)' }}>Delivery Fee</span>
            <span style={{ fontWeight: 600, color: deliveryFee === 0 ? 'var(--green)' : 'var(--navy)' }}>
              {deliveryFee === 0 ? 'FREE' : `₨${deliveryFee}`}
            </span>
          </div>
          {deliveryFee > 0 && (
            <p style={{ fontSize: '0.72rem', color: 'var(--user-primary)', margin: 0 }}>
              Add ₨{(2000 - subtotal).toLocaleString()} more for free delivery
            </p>
          )}
        </div>

        <div style={{ height: 1, background: 'var(--gray-200)', margin: '0.75rem 0' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy)' }}>Total</span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.25rem', color: 'var(--navy)' }}>₨{total.toLocaleString()}</span>
        </div>

        {/* Prescription warning */}
        {requiresPrescription && (
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: '0.5rem',
            padding: '0.75rem', background: 'rgba(245,158,11,0.06)',
            border: '1px solid rgba(245,158,11,0.15)', borderRadius: 10,
            marginBottom: '1rem',
          }}>
            <Shield size={16} color="#d97706" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <span style={{ fontWeight: 600, fontSize: '0.78rem', color: '#92400e' }}>Prescription Required</span>
              <p style={{ fontSize: '0.72rem', color: '#92400e', margin: '0.2rem 0 0', opacity: 0.8 }}>
                Some items require a valid prescription. Upload one before checkout.
              </p>
            </div>
          </div>
        )}

        {/* Interaction warning */}
        {interactions.some(i => i.severity === 'severe') && (
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: '0.5rem',
            padding: '0.75rem', background: 'rgba(239,68,68,0.06)',
            border: '1px solid rgba(239,68,68,0.15)', borderRadius: 10,
            marginBottom: '1rem',
          }}>
            <AlertTriangle size={16} color="#dc2626" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <span style={{ fontWeight: 600, fontSize: '0.78rem', color: '#991b1b' }}>Drug Interaction Detected</span>
              <p style={{ fontSize: '0.72rem', color: '#991b1b', margin: '0.2rem 0 0', opacity: 0.8 }}>
                Severe drug interaction found. Please consult a pharmacist.
              </p>
            </div>
          </div>
        )}

        <motion.button
          whileHover={{ y: -2, boxShadow: '0 8px 24px rgba(14,165,233,0.3)' }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCheckout}
          className="btn-user-primary"
          disabled={showCheckout}
          style={{
            width: '100%', padding: '0.85rem',
            fontSize: '0.92rem', fontWeight: 700,
            opacity: showCheckout ? 0.7 : 1,
          }}
        >
          {showCheckout ? 'Processing...' : <>Place Order <ArrowRight size={18} /></>}
        </motion.button>

        <p style={{ textAlign: 'center', fontSize: '0.7rem', color: 'var(--gray-400)', marginTop: '0.75rem' }}>
          🔒 Secure checkout · Free returns within 7 days
        </p>
      </div>
    </div>
  );
}
