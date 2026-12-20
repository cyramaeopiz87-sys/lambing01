import React from 'react';
import { motion } from 'motion/react';

export default function SunsetScene({ onReplay }) {
  return (
    <motion.section
      className="scene-stage"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35, duration: 0.9 }}
        style={{
          background: 'rgba(253, 248, 238, 0.88)',
          backdropFilter: 'blur(10px)',
          border: '1.5px solid rgba(255, 255, 255, 0.65)',
          borderRadius: '24px',
          padding: 'clamp(1.75rem, 4.5vw, 2.75rem)',
          maxWidth: '490px',
          width: '100%',
          boxShadow: '0 22px 48px rgba(60, 42, 36, 0.14)',
          marginBottom: '1.8rem',
        }}
      >
        <motion.p
          className="handwritten"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.8 }}
          style={{
            fontSize: 'clamp(1.6rem, 4vw, 2.05rem)',
            lineHeight: 1.4,
            color: '#3c342e',
            marginBottom: '1rem',
          }}
        >
          that’s all for now, bubba hehe.
        </motion.p>

        <motion.p
          className="handwritten"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.8 }}
          style={{
            fontSize: 'clamp(1.5rem, 3.8vw, 1.95rem)',
            lineHeight: 1.4,
            color: '#4c423a',
            marginBottom: '1.1rem',
          }}
        >
          hope this little corner of the internet made your day a bit brighter.
        </motion.p>

        <motion.p
          className="handwritten"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.65, duration: 0.8 }}
          style={{
            fontSize: 'clamp(1.6rem, 4vw, 2.05rem)',
            fontWeight: 700,
            color: '#3c342e',
          }}
        >
          take care, okay? ♡
        </motion.p>
      </motion.div>

      <motion.button
        type="button"
        className="soft-btn"
        onClick={onReplay}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 0.7 }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.96 }}
      >
        <span>visit the garden again ↺</span>
      </motion.button>
    </motion.section>
  );
}
