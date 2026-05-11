// src/user/pages/MedicationGuidance.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, Search, Pill, ChevronDown, ChevronUp,
  Clock, AlertTriangle, Shield, ThermometerSun,
  Info, Heart, X
} from 'lucide-react';
import { MEDICINES, getMedicationGuidance } from '../../services/userService';

export default function MedicationGuidance() {
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(MEDICINES.map(m => m.category))];

  const filtered = MEDICINES.filter(m => {
    const matchSearch = !search || m.name.toLowerCase().includes(search.toLowerCase()) || m.generic.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === 'All' || m.category === selectedCategory;
    return matchSearch && matchCat;
  });

  const guidanceIcons = [
    { key: 'usage', label: 'How to Use', icon: Clock, color: '#0ea5e9', bg: '#e0f2fe' },
    { key: 'sideEffects', label: 'Side Effects', icon: AlertTriangle, color: '#f59e0b', bg: '#fef3c7' },
    { key: 'storage', label: 'Storage', icon: ThermometerSun, color: '#10b981', bg: '#d1fae5' },
    { key: 'warnings', label: 'Warnings', icon: Shield, color: '#ef4444', bg: 'rgba(239,68,68,0.08)' },
  ];

  return (
    <div>
      {/* Info Banner */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          display: 'flex', alignItems: 'flex-start', gap: '0.75rem',
          padding: '1.25rem 1.5rem',
          background: 'linear-gradient(135deg, rgba(14,165,233,0.06) 0%, rgba(6,182,212,0.04) 100%)',
          border: '1px solid rgba(14,165,233,0.12)',
          borderRadius: 'var(--radius-card)', marginBottom: '1.5rem',
        }}
      >
        <BookOpen size={22} color="var(--user-primary)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--navy)', margin: '0 0 0.25rem' }}>
            Medication Guidance Center
          </h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--gray-500)', margin: 0, lineHeight: 1.6 }}>
            Access detailed usage instructions, side effects, storage guidelines, and safety warnings for all medicines. Always follow your doctor's advice.
          </p>
        </div>
      </motion.div>

      {/* Search & Filter */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <div className="user-search" style={{ flex: 1, maxWidth: 400 }}>
          <Search size={16} color="var(--gray-400)" />
          <input
            type="text" placeholder="Search by medicine name or generic..."
            value={search} onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: 'var(--gray-400)' }}>
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: 4 }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '0.35rem 0.85rem', borderRadius: 'var(--radius-full)',
              border: selectedCategory === cat ? '1.5px solid var(--user-primary)' : '1.5px solid var(--gray-200)',
              background: selectedCategory === cat ? 'var(--user-primary-light)' : 'white',
              color: selectedCategory === cat ? 'var(--user-primary-dark)' : 'var(--gray-600)',
              fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer',
              fontFamily: 'var(--font-body)', whiteSpace: 'nowrap',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Medicine List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {filtered.map((med, i) => {
          const guide = getMedicationGuidance(med.id);
          const isExpanded = expandedId === med.id;

          return (
            <motion.div
              key={med.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="user-card"
              style={{ padding: 0, overflow: 'hidden' }}
            >
              {/* Header - always visible */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : med.id)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '1rem 1.25rem', cursor: 'pointer',
                  transition: 'background 0.15s',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: 10, flexShrink: 0,
                    background: 'linear-gradient(135deg, #e0f2fe, #cffafe)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Pill size={20} color="var(--user-primary)" />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--navy)' }}>{med.name}</span>
                      <span style={{
                        fontSize: '0.65rem', fontWeight: 600, color: 'var(--user-primary)',
                        background: 'var(--user-primary-light)', padding: '0.1rem 0.45rem', borderRadius: 5,
                      }}>
                        {med.category}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>
                      {med.generic} · {med.dosage} · {med.manufacturer}
                    </div>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={18} color="var(--gray-400)" />
                </motion.div>
              </div>

              {/* Expanded Content */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ padding: '0 1.25rem 1.25rem', borderTop: '1px solid var(--gray-100)' }}>
                      {/* Description */}
                      <p style={{ fontSize: '0.85rem', color: 'var(--gray-600)', lineHeight: 1.6, margin: '1rem 0' }}>
                        {med.description}
                      </p>

                      {/* Guidance Grid */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                        {guidanceIcons.map(({ key, label, icon: Icon, color, bg }) => (
                          <div
                            key={key}
                            style={{
                              padding: '0.85rem', background: bg, borderRadius: 12,
                              border: `1px solid ${color}15`,
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }}>
                              <Icon size={15} color={color} />
                              <span style={{ fontWeight: 600, fontSize: '0.78rem', color }}>{label}</span>
                            </div>
                            <p style={{ fontSize: '0.78rem', color: 'var(--gray-600)', margin: 0, lineHeight: 1.5 }}>
                              {guide[key]}
                            </p>
                          </div>
                        ))}
                      </div>

                      <style>{`@media (max-width: 640px) { div[style*="repeat(1fr 1fr)"] { grid-template-columns: 1fr !important; } }`}</style>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <Search size={48} color="var(--gray-200)" style={{ marginBottom: '0.75rem' }} />
          <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--gray-400)', fontWeight: 600 }}>No medicines found</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--gray-400)' }}>Try a different search term</p>
        </div>
      )}
    </div>
  );
}
