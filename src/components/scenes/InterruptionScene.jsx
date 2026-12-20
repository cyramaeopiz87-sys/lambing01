import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function InterruptionScene({ onNext }) {
  const [choice, setChoice] = useState(null);

  const reactions = {
    yes: 'correct answer!! 10/10, gold star for you. go get that treat later hehe.',
    no: 'nice try, but the garden council has overruled you. you definitely do!',
  };

  return (
    <motion.section
      className="scene-stage"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18, transition: { duration: 0.55 } }}
      transition={{ duration: 0.75 }}
    >
      {/* Cute little garden creature */}
      <motion.div
        initial={{ y: 50, scale: 0.7, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        style={{ marginBottom: '1rem' }}
      >
        <motion.svg
          width="110"
          height="110"
          viewBox="0 0 110 110"
          fill="none"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Ears */}
          <ellipse cx="38" cy="28" rx="9" ry="20" fill="#fdf6e7" stroke="#5b4d44" strokeWidth="2.5" transform="rotate(-10 38 28)" />
          <ellipse cx="72" cy="28" rx="9" ry="20" fill="#fdf6e7" stroke="#5b4d44" strokeWidth="2.5" transform="rotate(10 72 28)" />
          <ellipse cx="38" cy="29" rx="4.5" ry="12" fill="#f6cbd1" transform="rotate(-10 38 29)" />
          <ellipse cx="72" cy="29" rx="4.5" ry="12" fill="#f6cbd1" transform="rotate(10 72 29)" />
          {/* Body/Head */}
          <circle cx="55" cy="64" r="32" fill="#fdf6e7" stroke="#5b4d44" strokeWidth="2.5" />
          {/* Little sprout on head */}
          <path d="M55 32 Q55 20 64 17 Q62 27 55 32" fill="#82b073" />
          {/* Eyes & cheeks */}
          <circle cx="44" cy="60" r="3.2" fill="#3c342e" />
          <circle cx="66" cy="60" r="3.2" fill="#3c342e" />
          <ellipse cx="36" cy="66" rx="5" ry="3" fill="#f6b8b8" opacity="0.7" />
          <ellipse cx="74" cy="66" rx="5" ry="3" fill="#f6b8b8" opacity="0.7" />
          {/* Smile */}
          <path d="M50 67 Q55 72 60 67" stroke="#3c342e" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </motion.svg>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{ fontSize: '1.05rem', color: '#6b5e55', fontWeight: 700, marginBottom: '0.35rem' }}
      >
        wait bub, important question.
      </motion.p>

      <motion.h2
        className="handwritten"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        style={{
          fontSize: 'clamp(2rem, 5vw, 2.8rem)',
          color: '#3c342e',
          marginBottom: '1.6rem',
          lineHeight: 1.15,
        }}
      >
        do you deserve a little treat today?
      </motion.h2>

      <AnimatePresence mode="wait">
        {!choice ? (
          <motion.div
            key="choices"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ delay: 0.65 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', justifyContent: 'center' }}
          >
            <motion.button
              type="button"
              className="soft-btn"
              onClick={() => setChoice('yes')}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              yes, obviously
            </motion.button>
            <motion.button
              type="button"
              className="soft-btn soft-btn-secondary"
              onClick={() => setChoice('no')}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              hmm maybe not
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="reaction"
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.4rem' }}
          >
            <div
              style={{
                background: 'rgba(253, 248, 238, 0.92)',
                border: '1.5px solid rgba(127, 168, 121, 0.35)',
                borderRadius: '18px',
                padding: '1rem 1.5rem',
                maxWidth: '420px',
                boxShadow: '0 10px 24px rgba(60, 52, 46, 0.08)',
              }}
            >
              <p style={{ fontSize: '1.05rem', fontWeight: 600, color: '#3c342e', lineHeight: 1.45 }}>
                {reactions[choice]}
              </p>
            </div>

            <motion.button
              type="button"
              className="soft-btn"
              onClick={onNext}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <span>okayy, what’s next? →</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
