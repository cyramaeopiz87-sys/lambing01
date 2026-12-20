import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

const BOUQUET_FLOWERS = [
  { id: 'left', x: 86, y: 82, petal: '#f4adb6', inner: '#f8c8ce', center: '#fde4a6', delay: 0.35, scale: 0.95 },
  { id: 'right', x: 154, y: 82, petal: '#cbb7ea', inner: '#dfd2f5', center: '#f9e4a4', delay: 0.5, scale: 0.95 },
  { id: 'center', x: 120, y: 58, petal: '#fde184', inner: '#fef0b8', center: '#f2b04b', delay: 0.65, scale: 1.1 },
  { id: 'low-left', x: 74, y: 112, petal: '#fff9eb', inner: '#ffffff', center: '#f5c75d', delay: 0.8, scale: 0.88 },
  { id: 'low-right', x: 166, y: 112, petal: '#f7c59f', inner: '#fbe0ca', center: '#fde4a6', delay: 0.95, scale: 0.88 },
];

const SPARKLES = [
  { x: 48, y: 52, delay: 1.1 },
  { x: 192, y: 54, delay: 1.35 },
  { x: 120, y: 22, delay: 1.55 },
  { x: 58, y: 142, delay: 1.75 },
  { x: 182, y: 140, delay: 1.95 },
];

export default function BouquetScene({ onNext }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      className="scene-stage"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18, transition: { duration: 0.6 } }}
      transition={{ duration: 0.85 }}
    >
      {/* Bouquet SVG */}
      <div style={{ position: 'relative', width: '250px', height: '250px', marginBottom: '1rem' }}>
        <svg viewBox="0 0 240 240" fill="none" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
          {/* Leaves unfolding */}
          <motion.path
            d="M120 170 Q68 136 52 108 Q86 112 120 160"
            fill="#82b073"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.7, ease: 'easeOut' }}
            style={{ transformOrigin: '120px 170px' }}
          />
          <motion.path
            d="M120 170 Q172 136 188 108 Q154 112 120 160"
            fill="#709e62"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.7, ease: 'easeOut' }}
            style={{ transformOrigin: '120px 170px' }}
          />

          {/* Stems */}
          <motion.g
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.75, ease: 'easeOut' }}
            style={{ transformOrigin: '120px 212px' }}
          >
            <path d="M120 212 L86 82" stroke="#628e57" strokeWidth="4" strokeLinecap="round" />
            <path d="M120 212 L154 82" stroke="#628e57" strokeWidth="4" strokeLinecap="round" />
            <path d="M120 212 L120 58" stroke="#537a4e" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M120 212 L74 112" stroke="#6e9b62" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M120 212 L166 112" stroke="#6e9b62" strokeWidth="3.5" strokeLinecap="round" />
          </motion.g>

          {/* Paper wrap */}
          <motion.path
            d="M82 140 L158 140 L134 214 L106 214 Z"
            fill="#fdf6e7"
            stroke="#e4d5bc"
            strokeWidth="2"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
          />

          {/* Ribbon */}
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.1, type: 'spring', stiffness: 220, damping: 16 }}
            style={{ transformOrigin: '120px 176px' }}
          >
            <motion.g
              animate={prefersReduced ? {} : { rotate: [-1.5, 1.5, -1.5] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '120px 176px' }}
            >
              <path d="M104 176 Q120 183 136 176" stroke="#f3a6a6" strokeWidth="6" strokeLinecap="round" />
              <ellipse cx="110" cy="176" rx="9" ry="5" fill="#f3b5b5" transform="rotate(-18 110 176)" />
              <ellipse cx="130" cy="176" rx="9" ry="5" fill="#f3b5b5" transform="rotate(18 130 176)" />
              <circle cx="120" cy="176" r="4.5" fill="#e9969e" />
            </motion.g>
          </motion.g>

          {/* Individual Blooms (outer g handles translate, inner motion.g handles scale) */}
          {BOUQUET_FLOWERS.map((f) => (
            <g key={f.id} transform={`translate(${f.x}, ${f.y})`}>
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: f.scale, opacity: 1 }}
                transition={{ delay: f.delay, type: 'spring', stiffness: 200, damping: 14 }}
                style={{ transformOrigin: '0px 0px' }}
              >
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <ellipse
                    key={deg}
                    cx="0"
                    cy="-12"
                    rx="6.8"
                    ry="11"
                    fill={f.petal}
                    stroke="rgba(60,52,46,0.07)"
                    strokeWidth="0.9"
                    transform={`rotate(${deg})`}
                  />
                ))}
                {[22.5, 112.5, 202.5, 292.5].map((deg) => (
                  <ellipse
                    key={deg}
                    cx="0"
                    cy="-8"
                    rx="5"
                    ry="7.5"
                    fill={f.inner}
                    transform={`rotate(${deg})`}
                  />
                ))}
                <circle cx="0" cy="0" r="6.5" fill={f.center} />
              </motion.g>
            </g>
          ))}

          {/* Sparkles */}
          {SPARKLES.map((s, idx) => (
            <motion.path
              key={idx}
              d={`M${s.x} ${s.y - 7} L${s.x + 2} ${s.y - 2} L${s.x + 7} ${s.y} L${s.x + 2} ${s.y + 2} L${s.x} ${s.y + 7} L${s.x - 2} ${s.y + 2} L${s.x - 7} ${s.y} L${s.x - 2} ${s.y - 2} Z`}
              fill="#fde4a6"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.15, 0.75, 1.1, 0], opacity: [0, 1, 0.5, 1, 0] }}
              transition={{ delay: s.delay, duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: `${s.x}px ${s.y}px` }}
            />
          ))}
        </svg>
      </div>

      <motion.p
        className="handwritten"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.35, duration: 0.85 }}
        style={{
          fontSize: 'clamp(1.65rem, 4.2vw, 2.2rem)',
          color: '#3c342e',
          lineHeight: 1.3,
          maxWidth: '490px',
          marginBottom: '1.8rem',
        }}
      >
        i’d give you these in person if i could, but for now, here’s a little virtual bouquet. ♡
      </motion.p>

      <motion.button
        type="button"
        className="soft-btn"
        onClick={onNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.95 }}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.96 }}
      >
        <span>one last thing...</span>
      </motion.button>
    </motion.section>
  );
}
