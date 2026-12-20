import React from 'react';
import { motion } from 'motion/react';

const BOUQUET_FLOWERS = [
  { x: 92, y: 84, petal: '#f6cbd1', center: '#fde4a6', delay: 0.25, scale: 0.95 },
  { x: 148, y: 82, petal: '#d9c6f0', center: '#f9e4a4', delay: 0.45, scale: 0.92 },
  { x: 120, y: 62, petal: '#fde28a', center: '#f2b04b', delay: 0.65, scale: 1.08 },
  { x: 76, y: 112, petal: '#fff8e7', center: '#f5c75d', delay: 0.85, scale: 0.86 },
  { x: 164, y: 112, petal: '#f7c59f', center: '#fde4a6', delay: 1.05, scale: 0.88 },
];

const SPARKLES = [
  { x: 52, y: 54, delay: 1.1 },
  { x: 186, y: 58, delay: 1.35 },
  { x: 120, y: 24, delay: 1.55 },
  { x: 64, y: 142, delay: 1.7 },
  { x: 176, y: 140, delay: 1.9 },
];

export default function BouquetScene({ onNext }) {
  return (
    <motion.section
      className="scene-stage"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18, transition: { duration: 0.6 } }}
      transition={{ duration: 0.85 }}
    >
      {/* Bouquet SVG */}
      <div style={{ position: 'relative', width: '240px', height: '240px', marginBottom: '1rem' }}>
        <svg viewBox="0 0 240 240" fill="none" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
          {/* Leaves unfolding */}
          <motion.path
            d="M120 175 Q70 140 54 114 Q86 116 120 165"
            fill="#82b073"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.7, ease: 'easeOut' }}
            style={{ transformOrigin: '120px 175px' }}
          />
          <motion.path
            d="M120 175 Q170 140 186 114 Q154 116 120 165"
            fill="#709e62"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.7, ease: 'easeOut' }}
            style={{ transformOrigin: '120px 175px' }}
          />

          {/* Stems */}
          <motion.g
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            style={{ transformOrigin: '120px 210px' }}
          >
            <path d="M120 212 L92 84" stroke="#628e57" strokeWidth="4" strokeLinecap="round" />
            <path d="M120 212 L148 82" stroke="#628e57" strokeWidth="4" strokeLinecap="round" />
            <path d="M120 212 L120 62" stroke="#537a4e" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M120 212 L76 112" stroke="#6e9b62" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M120 212 L164 112" stroke="#6e9b62" strokeWidth="3.5" strokeLinecap="round" />
          </motion.g>

          {/* Paper wrap */}
          <motion.path
            d="M84 142 L156 142 L134 214 L106 214 Z"
            fill="#fdf6e7"
            stroke="#e4d5bc"
            strokeWidth="2"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          />

          {/* Ribbon */}
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.15, type: 'spring', stiffness: 220, damping: 16 }}
            style={{ transformOrigin: '120px 176px' }}
          >
            <path d="M104 176 Q120 183 136 176" stroke="#f3a6a6" strokeWidth="6" strokeLinecap="round" />
            <ellipse cx="110" cy="176" rx="9" ry="5" fill="#f3b5b5" transform="rotate(-18 110 176)" />
            <ellipse cx="130" cy="176" rx="9" ry="5" fill="#f3b5b5" transform="rotate(18 130 176)" />
            <circle cx="120" cy="176" r="4.5" fill="#e9969e" />
          </motion.g>

          {/* Individual Blooms */}
          {BOUQUET_FLOWERS.map((f, idx) => (
            <motion.g
              key={idx}
              transform={`translate(${f.x}, ${f.y}) scale(${f.scale})`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: f.scale, opacity: 1 }}
              transition={{ delay: f.delay, type: 'spring', stiffness: 200, damping: 14 }}
            >
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <ellipse
                  key={deg}
                  cx="0"
                  cy="-12"
                  rx="7.5"
                  ry="11"
                  fill={f.petal}
                  stroke="rgba(60,52,46,0.08)"
                  strokeWidth="1"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx="0" cy="0" r="7" fill={f.center} />
            </motion.g>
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
