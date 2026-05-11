// src/user/pages/ConsultPharmacist.jsx
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare, Send, Paperclip, Bot, User,
  Pill, AlertTriangle, Phone, Video, MoreVertical,
  Sparkles, Clock, Check, CheckCheck
} from 'lucide-react';

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: 'bot',
    text: 'Hello! 👋 I\'m your MedSenseAI pharmacy assistant. How can I help you today?',
    time: '10:00 AM',
    type: 'text',
  },
  {
    id: 2,
    sender: 'bot',
    text: 'You can ask me about:\n• Medication side effects & interactions\n• Dosage guidance\n• Prescription queries\n• Or connect with a live pharmacist',
    time: '10:00 AM',
    type: 'text',
  },
];

const QUICK_REPLIES = [
  'Check drug interactions',
  'I need dosage guidance',
  'Talk to a pharmacist',
  'Side effects of my medicines',
];

const AI_RESPONSES = {
  'check drug interactions': 'I can help with that! Please tell me which medicines you\'re currently taking, and I\'ll check for any potential interactions. You can also go to the **Cart** page where interactions are automatically checked.',
  'i need dosage guidance': 'Of course! Please specify the medicine name, and I\'ll provide detailed dosage instructions. You can also visit the **Medication Guidance** section for comprehensive information.',
  'talk to a pharmacist': '🧑‍⚕️ I\'m connecting you with a licensed pharmacist. Our pharmacists are typically available during business hours (9 AM - 9 PM). Average wait time: **2-3 minutes**.\n\n*A pharmacist will join this conversation shortly...*',
  'side effects of my medicines': 'I can look up side effects for any medication. Which medicine would you like to know about? Common medications include Metformin, Omeprazole, Lipitor, and others in our catalog.',
};

export default function ConsultPharmacist() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [escalated, setEscalated] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text',
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate AI response
    setIsTyping(true);
    setTimeout(() => {
      const lowerText = text.trim().toLowerCase();
      let responseText = AI_RESPONSES[lowerText];

      if (!responseText) {
        if (lowerText.includes('interact')) {
          responseText = AI_RESPONSES['check drug interactions'];
        } else if (lowerText.includes('dosage') || lowerText.includes('dose')) {
          responseText = AI_RESPONSES['i need dosage guidance'];
        } else if (lowerText.includes('pharmacist') || lowerText.includes('human') || lowerText.includes('talk')) {
          responseText = AI_RESPONSES['talk to a pharmacist'];
          setEscalated(true);
        } else if (lowerText.includes('side effect')) {
          responseText = AI_RESPONSES['side effects of my medicines'];
        } else {
          responseText = `Thank you for your question about "${text.trim()}". Let me look into that for you.\n\nBased on our medication database, I recommend checking our **Medication Guidance** section for detailed information. If you need personalized advice, I can connect you with a licensed pharmacist.\n\nWould you like to speak with a pharmacist?`;
        }
      }

      if (lowerText.includes('pharmacist') || lowerText.includes('talk')) {
        setEscalated(true);
      }

      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: responseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'text',
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1.5rem', height: 'calc(100vh - 160px)' }}>
      <style>{`@media (max-width: 900px) { div[style*="1fr 300px"] { grid-template-columns: 1fr !important; } .consult-sidebar { display: none !important; } }`}</style>

      {/* Chat Area */}
      <div style={{
        display: 'flex', flexDirection: 'column',
        background: 'white', borderRadius: 'var(--radius-card)',
        border: '1px solid var(--gray-200)', overflow: 'hidden',
      }}>
        {/* Chat Header */}
        <div style={{
          padding: '0.85rem 1.25rem',
          borderBottom: '1px solid var(--gray-200)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: escalated ? 'linear-gradient(135deg, #10b981, #06b6d4)' : 'linear-gradient(135deg, var(--user-primary), var(--user-accent))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {escalated ? <User size={20} color="white" /> : <Bot size={20} color="white" />}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--navy)' }}>
                {escalated ? 'Pharmacist Chat' : 'MedSense AI Assistant'}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981' }} />
                <span style={{ fontSize: '0.72rem', color: 'var(--gray-400)' }}>
                  {escalated ? 'Pharmacist Connected' : 'AI Assistant Online'}
                </span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {escalated && (
              <>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-400)', padding: 6, borderRadius: 8 }}>
                  <Phone size={18} />
                </button>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-400)', padding: 6, borderRadius: 8 }}>
                  <Video size={18} />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Messages */}
        <div style={{
          flex: 1, overflowY: 'auto', padding: '1.25rem',
          display: 'flex', flexDirection: 'column', gap: '0.75rem',
          background: '#fafbfd',
        }}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                display: 'flex',
                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem', maxWidth: '75%' }}>
                {msg.sender === 'bot' && (
                  <div style={{
                    width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                    background: 'linear-gradient(135deg, var(--user-primary), var(--user-accent))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Bot size={14} color="white" />
                  </div>
                )}
                <div>
                  <div className={`chat-bubble ${msg.sender}`} style={{ whiteSpace: 'pre-line' }}>
                    {msg.text.split('**').map((part, i) =>
                      i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                    )}
                  </div>
                  <div style={{
                    fontSize: '0.65rem', color: 'var(--gray-400)', marginTop: '0.2rem',
                    textAlign: msg.sender === 'user' ? 'right' : 'left',
                    display: 'flex', alignItems: 'center', gap: 3,
                    justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  }}>
                    {msg.time}
                    {msg.sender === 'user' && <CheckCheck size={12} color="var(--user-primary)" />}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem' }}
            >
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: 'linear-gradient(135deg, var(--user-primary), var(--user-accent))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Bot size={14} color="white" />
              </div>
              <div className="chat-bubble bot" style={{ display: 'flex', gap: '0.3rem', padding: '0.85rem 1.25rem' }}>
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                    style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--gray-400)' }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        {messages.length <= 3 && (
          <div style={{
            padding: '0.5rem 1.25rem', borderTop: '1px solid var(--gray-100)',
            display: 'flex', gap: '0.4rem', overflowX: 'auto',
          }}>
            {QUICK_REPLIES.map(reply => (
              <motion.button
                key={reply}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => sendMessage(reply)}
                style={{
                  padding: '0.35rem 0.85rem', borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--user-primary-mid)',
                  background: 'var(--user-primary-light)',
                  color: 'var(--user-primary-dark)',
                  fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer',
                  fontFamily: 'var(--font-body)', whiteSpace: 'nowrap',
                }}
              >
                {reply}
              </motion.button>
            ))}
          </div>
        )}

        {/* Input */}
        <div style={{
          padding: '0.85rem 1.25rem',
          borderTop: '1px solid var(--gray-200)',
          display: 'flex', alignItems: 'center', gap: '0.65rem',
        }}>
          <button style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--gray-400)', padding: 4,
          }}>
            <Paperclip size={18} />
          </button>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
            placeholder="Type your message..."
            style={{
              flex: 1, border: 'none', outline: 'none',
              fontSize: '0.88rem', fontFamily: 'var(--font-body)',
              color: 'var(--navy)', background: 'transparent',
            }}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => sendMessage(input)}
            disabled={!input.trim()}
            style={{
              width: 38, height: 38, borderRadius: 10,
              background: input.trim() ? 'var(--user-primary)' : 'var(--gray-100)',
              border: 'none', cursor: input.trim() ? 'pointer' : 'default',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.2s',
            }}
          >
            <Send size={16} color={input.trim() ? 'white' : 'var(--gray-400)'} />
          </motion.button>
        </div>
      </div>

      {/* Sidebar */}
      <div className="consult-sidebar" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {/* Status Card */}
        <div className="user-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Sparkles size={16} color="var(--user-primary)" />
            <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--navy)' }}>AI Assistant</span>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--gray-500)', lineHeight: 1.6, margin: 0 }}>
            Our AI assistant can help with medication queries, drug interactions, and dosage guidance. For complex cases, escalate to a licensed pharmacist.
          </p>
        </div>

        {/* Your Medications */}
        <div className="user-card">
          <h4 style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--navy)', marginBottom: '0.75rem' }}>
            Your Active Medications
          </h4>
          {['Metformin HCl', 'Lipitor', 'Omeprazole', 'Amlodipine'].map(med => (
            <div key={med} style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.4rem 0', borderBottom: '1px solid var(--gray-100)',
            }}>
              <Pill size={14} color="var(--user-primary)" />
              <span style={{ fontSize: '0.78rem', color: 'var(--gray-600)' }}>{med}</span>
            </div>
          ))}
        </div>

        {/* Emergency */}
        <div style={{
          padding: '1rem', background: 'rgba(239,68,68,0.04)',
          border: '1px solid rgba(239,68,68,0.12)', borderRadius: 'var(--radius-card)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }}>
            <AlertTriangle size={14} color="#dc2626" />
            <span style={{ fontWeight: 600, fontSize: '0.78rem', color: '#991b1b' }}>Emergency?</span>
          </div>
          <p style={{ fontSize: '0.72rem', color: '#b91c1c', margin: 0, lineHeight: 1.5 }}>
            For medical emergencies, call 1122 (Rescue) or visit the nearest hospital immediately.
          </p>
        </div>
      </div>
    </div>
  );
}
