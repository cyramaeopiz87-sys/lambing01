import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export default function SunsetScene({ onReplay }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      className="scene-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      style={{
        justifyContent: 'space-between',
        minHeight: '88dvh',
        paddingTop: '1.2rem',
        paddingBottom: '1.2rem',
      }}
    >
      {/* Final Handwritten Note (positioned cleanly at top-center, never covering characters) */}
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 2.2, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: 'rgba(253, 248, 238, 0.86)',
          backdropFilter: 'blur(10px)',
          border: '1.5px solid rgba(255, 255, 255, 0.65)',
          borderRadius: '22px',
          padding: 'clamp(1.25rem, 3.5vw, 1.9rem)',
          maxWidth: '470px',
          width: '100%',
          boxShadow: '0 18px 42px rgba(60, 42, 36, 0.12)',
          zIndex: 5,
        }}
      >
        <motion.p
          className="handwritten"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8 }}
          style={{
            fontSize: 'clamp(1.4rem, 3.6vw, 1.85rem)',
            lineHeight: 1.35,
            color: '#3c342e',
            marginBottom: '0.65rem',
          }}
        >
          that’s all for now, bubba hehe.
        </motion.p>

        <motion.p
          className="handwritten"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.95, duration: 0.8 }}
          style={{
            fontSize: 'clamp(1.32rem, 3.4vw, 1.72rem)',
            lineHeight: 1.35,
            color: '#4c423a',
            marginBottom: '0.75rem',
          }}
        >
          hope this little corner of the internet made your day a bit brighter.
        </motion.p>

        <motion.p
          className="handwritten"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.4, duration: 0.8 }}
          style={{
            fontSize: 'clamp(1.4rem, 3.6vw, 1.85rem)',
            fontWeight: 700,
            color: '#3c342e',
          }}
        >
          take care, okay? ♡
        </motion.p>
      </motion.div>

      {/* Two Illustrated Storybook Characters Watching the Sunset (Backs Facing Viewer) */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.65, duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: 'clamp(220px, 52vw, 310px)',
          marginTop: 'auto',
          marginBottom: '0.75rem',
          filter: 'drop-shadow(0 12px 24px rgba(72, 46, 38, 0.18))',
        }}
      >
        <svg viewBox="0 0 260 175" fill="none" style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
          {/* Warm rim-light halo behind both characters */}
          <ellipse cx="130" cy="115" rx="95" ry="50" fill="rgba(255, 214, 150, 0.22)" />
          {/* Soft meadow ground shadow */}
          <ellipse cx="128" cy="162" rx="76" ry="8" fill="rgba(72, 52, 42, 0.16)" />

          {/* GIRL (Left, back facing viewer, looking at sunset) */}
          <g transform="translate(86, 38)">
            {/* Legs */}
            <rect x="-9" y="88" width="6.5" height="34" rx="3" fill="#e8c3b0" />
            <rect x="2.5" y="88" width="6.5" height="34" rx="3" fill="#e8c3b0" />
            {/* Shoes */}
            <ellipse cx="-6" cy="122" rx="5.5" ry="3" fill="#6b5046" />
            <ellipse cx="6" cy="122" rx="5.5" ry="3" fill="#6b5046" />

            {/* Flowy Dress / Skirt */}
            <motion.path
              d="M-12 46 L12 46 L18 92 Q0 97 -18 92 Z"
              fill="#f3b5b5"
              stroke="#e59e9e"
              strokeWidth="1.2"
              animate={prefersReduced ? {} : { skewX: [0, 1.4, -0.8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '0px 46px' }}
            />
            {/* Soft Cream Cardigan / Top */}
            <path d="M-13 28 Q0 24 13 28 L14 52 L-14 52 Z" fill="#fdf6e7" />
            {/* Head (back) */}
            <circle cx="0" cy="16" r="13.5" fill="#4f3b34" />
            {/* Long Hair swaying gently in the breeze */}
            <motion.path
              d="M-13 14 C-16 30 -15 48 -11 58 Q0 62 11 58 C15 48 16 30 13 14 Z"
              fill="#4f3b34"
              animate={prefersReduced ? {} : { skewX: [0, 2.2, -1, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '0px 14px' }}
            />
            {/* Little Hair Ribbon */}
            <ellipse cx="0" cy="24" rx="4.5" ry="2.2" fill="#fde4a6" />
          </g>

          {/* BOY (Right, back facing viewer, looking at sunset) */}
          <g transform="translate(168, 30)">
            {/* Trousers / Legs */}
            <rect x="-11" y="76" width="9" height="52" rx="4" fill="#5e6b7a" />
            <rect x="2" y="76" width="9" height="52" rx="4" fill="#5e6b7a" />
            {/* Shoes */}
            <ellipse cx="-6.5" cy="128" rx="6.5" ry="3.2" fill="#4a3e38" />
            <ellipse cx="6.5" cy="128" rx="6.5" ry="3.2" fill="#4a3e38" />

            {/* Cozy Sage/Olive Sweater */}
            <path
              d="M-16 30 Q0 25 16 30 L15 78 Q0 81 -15 78 Z"
              fill="#7c9876"
              stroke="#688363"
              strokeWidth="1.2"
            />
            {/* Sweater collar */}
            <path d="M-7 29 Q0 33 7 29" stroke="#fdf6e7" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Head (back) */}
            <circle cx="0" cy="16" r="14" fill="#3c2f2a" />
            {/* Slightly tousled hair */}
            <motion.path
              d="M-14 15 C-14 4 -6 0 0 1 C7 0 14 4 14 15 C14 23 9 27 0 27 C-9 27 -14 23 -14 15 Z"
              fill="#3c2f2a"
              animate={prefersReduced ? {} : { rotate: [-0.8, 1, -0.8] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '0px 16px' }}
            />
          </g>
        </svg>
      </motion.div>

      <motion.button
        type="button"
        className="soft-btn"
        onClick={onReplay}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.9, duration: 0.7 }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.96 }}
      >
        <span>visit the garden again ↺</span>
      </motion.button>
    </motion.section>
  );
}
