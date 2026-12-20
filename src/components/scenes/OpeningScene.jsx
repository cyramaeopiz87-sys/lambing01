import React from 'react';
import { motion } from 'motion/react';

export default function OpeningScene({ onNext }) {
  return (
    <motion.section
      className="scene-stage"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16, transition: { duration: 0.55, ease: 'easeInOut' } }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.h1
        className="handwritten"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.85, ease: 'easeOut' }}
        style={{
          fontSize: 'clamp(2.8rem, 7vw, 4.4rem)',
          fontWeight: 700,
          color: '#3c342e',
          lineHeight: 1.1,
          marginBottom: '0.65rem',
        }}
      >
        heyyy bubba ♡
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8, ease: 'easeOut' }}
        style={{
          fontSize: 'clamp(1.05rem, 2.6vw, 1.25rem)',
          color: '#5d5148',
          marginBottom: '2.2rem',
          fontWeight: 600,
        }}
      >
        i made a little something for you hehe.
      </motion.p>

      <motion.button
        type="button"
        className="soft-btn"
        onClick={onNext}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.15, duration: 0.6, ease: 'easeOut' }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.96 }}
      >
        <span>come see!</span>
      </motion.button>
    </motion.section>
  );
}
