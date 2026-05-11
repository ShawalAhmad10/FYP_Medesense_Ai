// src/user/pages/UploadPrescription.jsx
import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload, FileText, Camera, X, Check, Pill,
  ShoppingCart, AlertCircle, Sparkles, Eye, Image
} from 'lucide-react';
import { MEDICINES } from '../../services/userService';

// Simulate OCR extraction
function simulateOCR() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        doctorName: 'Dr. Farah Khan',
        patientName: 'Ahmad Hassan',
        date: '2026-05-10',
        medicines: [
          { name: 'Metformin HCl 500mg', matched: MEDICINES.find(m => m.id === 'm5'), dosage: '1 tablet twice daily', duration: '30 days' },
          { name: 'Lipitor 20mg', matched: MEDICINES.find(m => m.id === 'm4'), dosage: '1 tablet at bedtime', duration: '30 days' },
          { name: 'Omeprazole 20mg', matched: MEDICINES.find(m => m.id === 'm3'), dosage: '1 capsule before breakfast', duration: '14 days' },
        ],
      });
    }, 3000);
  });
}

export default function UploadPrescription() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ocrResult, setOcrResult] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [escalateNote, setEscalateNote] = useState('');
  const [escalated, setEscalated] = useState(false);
  const fileRef = useRef(null);

  const handleFile = useCallback((f) => {
    if (!f) return;
    setFile(f);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(f);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f && f.type.startsWith('image/')) handleFile(f);
  }, [handleFile]);

  const processOCR = async () => {
    setUploading(true);
    setProgress(0);
    // Simulate progress
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 90) { clearInterval(interval); return 90; }
        return p + Math.random() * 15;
      });
    }, 200);

    const result = await simulateOCR();
    clearInterval(interval);
    setProgress(100);
    setTimeout(() => {
      setUploading(false);
      setOcrResult(result);
    }, 500);
  };

  const addExtractedToCart = () => {
    const cart = JSON.parse(localStorage.getItem('medsense_cart') || '[]');
    ocrResult.medicines.forEach(med => {
      if (med.matched && !cart.some(c => c.id === med.matched.id)) {
        cart.push({
          id: med.matched.id,
          name: med.matched.name,
          price: med.matched.price,
          qty: 1,
          generic: med.matched.generic,
          requiresPrescription: med.matched.requiresPrescription,
        });
      }
    });
    localStorage.setItem('medsense_cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('storage'));
  };

  const handleEscalate = () => {
    setEscalated(true);
    setTimeout(() => setEscalated(false), 3000);
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setOcrResult(null);
    setProgress(0);
    setUploading(false);
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      {/* Upload Section */}
      {!ocrResult && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Info Banner */}
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: '0.75rem',
            padding: '1rem 1.25rem', background: 'var(--user-primary-light)',
            borderRadius: 'var(--radius-card)', marginBottom: '1.5rem',
            border: '1px solid rgba(14,165,233,0.15)',
          }}>
            <Sparkles size={20} color="var(--user-primary)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <h4 style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--user-primary-dark)', margin: '0 0 0.2rem' }}>
                AI-Powered Prescription Scanner
              </h4>
              <p style={{ fontSize: '0.78rem', color: 'var(--gray-600)', margin: 0, lineHeight: 1.5 }}>
                Upload a photo of your prescription and our OCR AI will automatically extract medicine names, dosages, and match them to our catalog.
              </p>
            </div>
          </div>

          {/* Upload Zone */}
          {!preview ? (
            <div
              className={`upload-zone ${dragging ? 'dragging' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current?.click()}
            >
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={e => handleFile(e.target.files[0])}
                style={{ display: 'none' }}
              />
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Upload size={48} color="var(--gray-300)" strokeWidth={1.5} />
              </motion.div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--navy)', margin: '1rem 0 0.35rem' }}>
                Drop your prescription here
              </h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--gray-400)', margin: 0 }}>
                or <span style={{ color: 'var(--user-primary)', fontWeight: 600, cursor: 'pointer' }}>click to browse</span>
              </p>
              <p style={{ fontSize: '0.72rem', color: 'var(--gray-400)', marginTop: '0.75rem' }}>
                Supports JPG, PNG, HEIC · Max 10MB
              </p>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--gray-400)' }}>
                  <Image size={14} /> Photo
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--gray-400)' }}>
                  <Camera size={14} /> Camera
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--gray-400)' }}>
                  <FileText size={14} /> Scan
                </div>
              </div>
            </div>
          ) : (
            // Preview + Process
            <div className="user-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--navy)', margin: 0 }}>
                  Prescription Preview
                </h3>
                <button onClick={reset} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-400)' }}>
                  <X size={18} />
                </button>
              </div>

              <div className="prescription-preview" style={{ marginBottom: '1.25rem', maxHeight: 300 }}>
                <img src={preview} alt="Prescription" style={{ width: '100%', objectFit: 'cover', maxHeight: 300 }} />
              </div>

              {uploading && (
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--navy)' }}>
                      {progress < 30 ? 'Uploading...' : progress < 70 ? 'Running OCR...' : progress < 100 ? 'Matching medicines...' : 'Complete!'}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{Math.round(progress)}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              )}

              {!uploading && (
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button className="btn-user-primary" onClick={processOCR} style={{ flex: 1 }}>
                    <Sparkles size={18} /> Extract Medicines with AI
                  </button>
                  <button className="btn-user-outline" onClick={reset}>
                    <X size={18} /> Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}

      {/* OCR Results */}
      <AnimatePresence>
        {ocrResult && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Success Banner */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '1rem 1.25rem', background: 'rgba(16,185,129,0.06)',
              border: '1px solid rgba(16,185,129,0.2)', borderRadius: 'var(--radius-card)',
              marginBottom: '1.5rem',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                background: 'rgba(16,185,129,0.1)', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Check size={20} color="var(--green)" />
              </div>
              <div>
                <span style={{ fontWeight: 600, fontSize: '0.88rem', color: '#065f46' }}>
                  Prescription Processed Successfully
                </span>
                <p style={{ fontSize: '0.75rem', color: '#059669', margin: '0.1rem 0 0' }}>
                  {ocrResult.medicines.length} medicines extracted · Doctor: {ocrResult.doctorName}
                </p>
              </div>
            </div>

            {/* Extracted Medicines */}
            <div className="user-card" style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--navy)', marginBottom: '1rem' }}>
                Extracted Medicines
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {ocrResult.medicines.map((med, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '1rem',
                      padding: '1rem', borderRadius: 12,
                      border: '1px solid var(--gray-200)', background: 'white',
                    }}
                  >
                    <div style={{
                      width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                      background: 'linear-gradient(135deg, #e0f2fe, #cffafe)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Pill size={22} color="var(--user-primary)" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--navy)' }}>
                        {med.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>
                        {med.dosage} · {med.duration}
                      </div>
                      {med.matched && (
                        <span className="badge badge-success" style={{ marginTop: '0.3rem' }}>
                          <Check size={10} /> Matched: {med.matched.name} — ₨{med.matched.price}
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button className="btn-user-primary" onClick={addExtractedToCart} style={{ flex: '1 1 200px' }}>
                <ShoppingCart size={18} /> Add All to Cart
              </button>
              <button className="btn-user-outline" onClick={() => { setEscalateNote(''); }} style={{ flex: '1 1 200px' }}>
                <AlertCircle size={18} /> Escalate to Pharmacist
              </button>
              <button className="btn-user-outline" onClick={reset}>
                Upload Another
              </button>
            </div>

            {/* Escalate section */}
            {escalateNote !== null && !escalated && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="user-card" style={{ marginTop: '1rem' }}
              >
                <h4 style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--navy)', marginBottom: '0.5rem' }}>
                  Note for Pharmacist (Optional)
                </h4>
                <textarea
                  value={escalateNote}
                  onChange={e => setEscalateNote(e.target.value)}
                  placeholder="Add any notes or questions about your prescription..."
                  style={{
                    width: '100%', minHeight: 80, padding: '0.75rem',
                    border: '1.5px solid var(--gray-200)', borderRadius: 10,
                    fontFamily: 'var(--font-body)', fontSize: '0.85rem',
                    resize: 'vertical', outline: 'none',
                  }}
                />
                <button className="btn-user-primary" onClick={handleEscalate} style={{ marginTop: '0.75rem' }}>
                  Send to Pharmacist
                </button>
              </motion.div>
            )}

            {escalated && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  marginTop: '1rem', padding: '1rem', background: 'rgba(16,185,129,0.06)',
                  border: '1px solid rgba(16,185,129,0.2)', borderRadius: 12,
                  textAlign: 'center',
                }}>
                <Check size={24} color="var(--green)" />
                <p style={{ fontWeight: 600, color: '#065f46', margin: '0.5rem 0 0', fontSize: '0.88rem' }}>
                  Prescription sent to pharmacist for review!
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
