import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function EnvelopeScene({ onNext }) {
  const [opened, setOpened] = useState(false);

  return (
    <motion.section
      className="scene-stage"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18, transition: { duration: 0.55 } }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="closed-envelope"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: -10, transition: { duration: 0.35 } }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}
          >
            <motion.button
              type="button"
              onClick={() => setOpened(true)}
              aria-label="Open the letter"
              whileHover={{ y: -6, rotate: -1.5, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                filter: 'drop-shadow(0 16px 28px rgba(60, 52, 46, 0.14))',
              }}
            >
              <svg width="240" height="164" viewBox="0 0 240 164" fill="none">
                <rect x="6" y="12" width="228" height="146" rx="14" fill="#fdf6e7" stroke="#e4d5bc" strokeWidth="2" />
                <path d="M8 148 L120 76 L232 148" fill="#f7ebd4" stroke="#e4d5bc" strokeWidth="2" strokeLinejoin="round" />
                <path d="M8 18 L120 96 L232 18" fill="#fbf0da" stroke="#e4d5bc" strokeWidth="2" strokeLinejoin="round" />
                {/* Little flower seal */}
                <circle cx="120" cy="92" r="16" fill="#f3b5b5" />
                <circle cx="120" cy="92" r="6" fill="#fde4a6" />
              </svg>
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              transition={{ delay: 0.4 }}
              style={{ fontSize: '0.98rem', color: '#6b5e55', fontWeight: 600 }}
            >
              tap the envelope to open ♡
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="opened-letter"
            initial={{ opacity: 0, y: 36, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: 'rgba(253, 248, 238, 0.94)',
              border: '1.5px solid #e6d8c0',
              borderRadius: '20px',
              padding: 'clamp(1.6rem, 4vw, 2.5rem)',
              maxWidth: '470px',
              width: '100%',
              boxShadow: '0 20px 44px rgba(60, 52, 46, 0.11)',
              textAlign: 'left',
            }}
          >
            <motion.p
              className="handwritten"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              style={{ fontSize: '1.9rem', fontWeight: 700, color: '#3c342e', marginBottom: '0.9rem' }}
            >
              dear bub,
            </motion.p>

            <motion.p
              className="handwritten"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.85 }}
              style={{
                fontSize: '1.65rem',
                lineHeight: 1.4,
                color: '#4c423a',
                marginBottom: '1.8rem',
              }}
            >
              just wanted to give you a little something today. nothing big, just a tiny surprise because why not? hehe.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.45, duration: 0.6 }}
              style={{ display: 'flex', justifyContent: 'flex-end' }}
            >
              <motion.button
                type="button"
                className="soft-btn"
                onClick={onNext}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                <span>step into the garden →</span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
