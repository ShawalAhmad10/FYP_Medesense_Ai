// src/user/pages/BrowseMedicines.jsx
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Filter, ShoppingCart, Plus, Check, AlertTriangle,
  Pill, Star, ChevronDown, X, Info, Shield, Eye
} from 'lucide-react';
import { MEDICINES, CATEGORIES, getMedicationGuidance } from '../../services/userService';

export default function BrowseMedicines() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('medsense_cart') || '[]'));
  const [addedFeedback, setAddedFeedback] = useState(null);

  const filtered = useMemo(() => {
    let result = MEDICINES;
    if (category !== 'All') result = result.filter(m => m.category === category);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.generic.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    return result;
  }, [search, category, sortBy]);

  const addToCart = (med) => {
    const existing = cart.find(c => c.id === med.id);
    let newCart;
    if (existing) {
      newCart = cart.map(c => c.id === med.id ? { ...c, qty: c.qty + 1 } : c);
    } else {
      newCart = [...cart, { id: med.id, name: med.name, price: med.price, qty: 1, generic: med.generic, requiresPrescription: med.requiresPrescription }];
    }
    setCart(newCart);
    localStorage.setItem('medsense_cart', JSON.stringify(newCart));
    setAddedFeedback(med.id);
    setTimeout(() => setAddedFeedback(null), 1500);
  };

  const isInCart = (id) => cart.some(c => c.id === id);

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <p style={{ fontSize: '0.82rem', color: 'var(--gray-400)', margin: 0 }}>
            {filtered.length} medicines available
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {/* Search */}
          <div className="user-search" style={{ maxWidth: 280 }}>
            <Search size={16} color="var(--gray-400)" />
            <input
              type="text" placeholder="Search medicines..."
              value={search} onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: 'var(--gray-400)' }}>
                <X size={14} />
              </button>
            )}
          </div>

          {/* Sort */}
          <div style={{ position: 'relative' }}>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{
                appearance: 'none', background: 'white', border: '1.5px solid var(--gray-200)',
                borderRadius: 'var(--radius-btn)', padding: '0.5rem 2rem 0.5rem 0.75rem',
                fontSize: '0.82rem', color: 'var(--gray-600)', fontFamily: 'var(--font-body)',
                cursor: 'pointer', fontWeight: 500,
              }}
            >
              <option value="name">Name A-Z</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            <ChevronDown size={14} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--gray-400)' }} />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
        {CATEGORIES.map(cat => (
          <motion.button
            key={cat}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCategory(cat)}
            style={{
              padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)',
              border: category === cat ? '1.5px solid var(--user-primary)' : '1.5px solid var(--gray-200)',
              background: category === cat ? 'var(--user-primary-light)' : 'white',
              color: category === cat ? 'var(--user-primary-dark)' : 'var(--gray-600)',
              fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
              fontFamily: 'var(--font-body)', whiteSpace: 'nowrap',
              transition: 'all 0.2s ease',
            }}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Medicines Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
        <AnimatePresence mode="popLayout">
          {filtered.map((med, i) => (
            <motion.div
              key={med.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className="medicine-card"
            >
              {/* Category + Rx badge */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{
                  fontSize: '0.68rem', fontWeight: 600, textTransform: 'uppercase',
                  letterSpacing: '0.06em', color: 'var(--user-primary)',
                  background: 'var(--user-primary-light)', padding: '0.2rem 0.6rem',
                  borderRadius: 6,
                }}>
                  {med.category}
                </span>
                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  {med.requiresPrescription && (
                    <span style={{
                      fontSize: '0.62rem', fontWeight: 700, color: '#dc2626',
                      background: 'rgba(239,68,68,0.08)', padding: '0.2rem 0.5rem',
                      borderRadius: 6, display: 'flex', alignItems: 'center', gap: 3,
                    }}>
                      <Shield size={9} /> Rx Required
                    </span>
                  )}
                  {!med.inStock && (
                    <span className="badge badge-danger">Out of Stock</span>
                  )}
                </div>
              </div>

              {/* Medicine icon placeholder */}
              <div style={{
                width: '100%', height: 100, borderRadius: 12,
                background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #cffafe 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1rem',
              }}>
                <Pill size={36} color="var(--user-primary)" strokeWidth={1.5} />
              </div>

              {/* Info */}
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--navy)', margin: '0 0 0.2rem' }}>
                {med.name}
              </h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--gray-400)', margin: '0 0 0.15rem' }}>
                {med.generic} · {med.dosage}
              </p>
              <p style={{ fontSize: '0.72rem', color: 'var(--gray-400)', margin: '0 0 0.75rem' }}>
                {med.manufacturer} · {med.unit}
              </p>

              {/* Price + Actions */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.15rem', color: 'var(--navy)' }}>
                    ₨{med.price}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedMedicine(med)}
                    style={{
                      width: 34, height: 34, borderRadius: 8,
                      border: '1px solid var(--gray-200)', background: 'white',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', color: 'var(--gray-500)',
                    }}
                  >
                    <Eye size={16} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => med.inStock && addToCart(med)}
                    disabled={!med.inStock}
                    style={{
                      height: 34, borderRadius: 8, border: 'none',
                      background: addedFeedback === med.id ? 'var(--green)' : isInCart(med.id) ? 'var(--user-primary-dark)' : 'var(--user-primary)',
                      color: 'white', display: 'flex', alignItems: 'center',
                      justifyContent: 'center', cursor: med.inStock ? 'pointer' : 'not-allowed',
                      padding: '0 0.75rem', gap: '0.35rem', fontSize: '0.78rem',
                      fontWeight: 600, fontFamily: 'var(--font-body)',
                      opacity: med.inStock ? 1 : 0.5,
                      transition: 'background 0.2s',
                    }}
                  >
                    {addedFeedback === med.id ? <><Check size={14} /> Added</> : isInCart(med.id) ? <><Plus size={14} /> Add More</> : <><ShoppingCart size={14} /> Add</>}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <Search size={48} color="var(--gray-200)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--gray-400)', fontWeight: 600 }}>No medicines found</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--gray-400)' }}>Try adjusting your search or category filter</p>
        </div>
      )}

      {/* Medicine Detail Modal */}
      <AnimatePresence>
        {selectedMedicine && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMedicine(null)}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              zIndex: 1000, padding: '2rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              style={{
                background: 'white', borderRadius: 'var(--radius-card)',
                padding: '2rem', maxWidth: 520, width: '100%', maxHeight: '85vh',
                overflowY: 'auto', position: 'relative',
              }}
            >
              <button
                onClick={() => setSelectedMedicine(null)}
                style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-400)' }}
              >
                <X size={20} />
              </button>

              <div style={{
                width: '100%', height: 120, borderRadius: 12,
                background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.5rem',
              }}>
                <Pill size={48} color="var(--user-primary)" strokeWidth={1.5} />
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <span className="badge badge-info">{selectedMedicine.category}</span>
                {selectedMedicine.requiresPrescription && <span className="badge badge-danger"><Shield size={10} /> Rx Required</span>}
              </div>

              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.4rem', color: 'var(--navy)', margin: '0 0 0.25rem' }}>
                {selectedMedicine.name}
              </h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--gray-400)', margin: '0 0 0.5rem' }}>
                {selectedMedicine.generic} · {selectedMedicine.dosage} · {selectedMedicine.manufacturer}
              </p>
              <p style={{ fontSize: '0.88rem', color: 'var(--gray-600)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {selectedMedicine.description}
              </p>

              {/* Guidance */}
              {(() => {
                const guide = getMedicationGuidance(selectedMedicine.id);
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    {[
                      { label: 'How to Use', text: guide.usage, icon: '💊' },
                      { label: 'Side Effects', text: guide.sideEffects, icon: '⚠️' },
                      { label: 'Storage', text: guide.storage, icon: '🏠' },
                      { label: 'Warnings', text: guide.warnings, icon: '🛡️' },
                    ].map(item => (
                      <div key={item.label} style={{ padding: '0.75rem', background: 'var(--gray-100)', borderRadius: 10 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem' }}>
                          <span>{item.icon}</span>
                          <span style={{ fontWeight: 600, fontSize: '0.8rem', color: 'var(--navy)' }}>{item.label}</span>
                        </div>
                        <p style={{ fontSize: '0.78rem', color: 'var(--gray-600)', margin: 0, lineHeight: 1.5 }}>{item.text}</p>
                      </div>
                    ))}
                  </div>
                );
              })()}

              {/* Price + Add to Cart */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'var(--gray-100)', borderRadius: 12 }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>Price</span>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--navy)' }}>₨{selectedMedicine.price}</div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--gray-400)' }}>{selectedMedicine.unit}</span>
                </div>
                <button
                  onClick={() => { addToCart(selectedMedicine); setSelectedMedicine(null); }}
                  className="btn-user-primary"
                  disabled={!selectedMedicine.inStock}
                  style={{ padding: '0.75rem 1.5rem' }}
                >
                  <ShoppingCart size={18} />
                  {selectedMedicine.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
