import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

const BOUQUET_FLOWERS = [
  { id: 'top-center', x: 120, y: 56, petal: '#fde184', inner: '#fef0b8', center: '#f2b04b', delay: 0.55, scale: 1.08 },
  { id: 'top-left', x: 84, y: 74, petal: '#f4adb6', inner: '#f8c8ce', center: '#fde4a6', delay: 0.4, scale: 0.96 },
  { id: 'top-right', x: 156, y: 74, petal: '#cbb7ea', inner: '#dfd2f5', center: '#f9e4a4', delay: 0.48, scale: 0.96 },
  { id: 'mid-left', x: 70, y: 102, petal: '#fff9eb', inner: '#ffffff', center: '#f5c75d', delay: 0.65, scale: 0.88 },
  { id: 'mid-right', x: 170, y: 102, petal: '#f7c59f', inner: '#fbe0ca', center: '#fde4a6', delay: 0.72, scale: 0.88 },
  { id: 'center-low', x: 120, y: 94, petal: '#f6cbd1', inner: '#fde4e8', center: '#f5c75d', delay: 0.8, scale: 1.0 },
  { id: 'low-left', x: 96, y: 112, petal: '#d9c6f0', inner: '#eee4fa', center: '#fde4a6', delay: 0.88, scale: 0.82 },
  { id: 'low-right', x: 144, y: 112, petal: '#fde28a', inner: '#fef3c7', center: '#f2b04b', delay: 0.95, scale: 0.82 },
];

const BABYS_BREATH = [
  { x: 64, y: 66 },
  { x: 102, y: 46 },
  { x: 138, y: 46 },
  { x: 176, y: 66 },
  { x: 58, y: 92 },
  { x: 182, y: 92 },
];

const SPARKLES = [
  { x: 42, y: 48, delay: 1.1 },
  { x: 198, y: 50, delay: 1.35 },
  { x: 120, y: 16, delay: 1.55 },
  { x: 52, y: 138, delay: 1.75 },
  { x: 188, y: 136, delay: 1.95 },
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
      <div style={{ position: 'relative', width: '250px', height: '250px', marginBottom: '0.85rem' }}>
        <svg viewBox="0 0 240 240" fill="none" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
          {/* Back Paper Cone (behind flowers) */}
          <motion.path
            d="M48 92 L120 44 L192 92 L138 214 L102 214 Z"
            fill="#f5e6cc"
            stroke="#dfc9a6"
            strokeWidth="2"
            strokeLinejoin="round"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.65 }}
            style={{ transformOrigin: '120px 150px' }}
          />

          {/* Greenery / Leaves */}
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.7, ease: 'easeOut' }}
            style={{ transformOrigin: '120px 155px' }}
          >
            <path d="M120 160 Q64 128 46 96 Q82 102 120 150" fill="#82b073" />
            <path d="M120 160 Q176 128 194 96 Q158 102 120 150" fill="#709e62" />
            <path d="M120 150 Q88 92 78 54 Q108 78 120 140" fill="#8ab87b" />
            <path d="M120 150 Q152 92 162 54 Q132 78 120 140" fill="#76a468" />
          </motion.g>

          {/* Stems */}
          <motion.g
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.7, ease: 'easeOut' }}
            style={{ transformOrigin: '120px 212px' }}
          >
            <path d="M120 212 L84 74" stroke="#628e57" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M120 212 L156 74" stroke="#628e57" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M120 212 L120 56" stroke="#537a4e" strokeWidth="4" strokeLinecap="round" />
            <path d="M120 212 L70 102" stroke="#6e9b62" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M120 212 L170 102" stroke="#6e9b62" strokeWidth="3.5" strokeLinecap="round" />
          </motion.g>

          {/* Baby's breath filler dots */}
          {BABYS_BREATH.map((dot, idx) => (
            <motion.circle
              key={idx}
              cx={dot.x}
              cy={dot.y}
              r="3.2"
              fill="#fffdf7"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.95 }}
              transition={{ delay: 0.95 + idx * 0.05, duration: 0.35 }}
              style={{ transformOrigin: `${dot.x}px ${dot.y}px` }}
            />
          ))}

          {/* Individual Blooms */}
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
                    cy="-11.5"
                    rx="6.6"
                    ry="10.5"
                    fill={f.petal}
                    stroke="rgba(60,52,46,0.07)"
                    strokeWidth="0.8"
                    transform={`rotate(${deg})`}
                  />
                ))}
                {[22.5, 112.5, 202.5, 292.5].map((deg) => (
                  <ellipse
                    key={deg}
                    cx="0"
                    cy="-7.5"
                    rx="4.8"
                    ry="7"
                    fill={f.inner}
                    transform={`rotate(${deg})`}
                  />
                ))}
                <circle cx="0" cy="0" r="6" fill={f.center} />
              </motion.g>
            </g>
          ))}

          {/* Front Paper Wrap Flaps (hugs the stems in front) */}
          <motion.g
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
          >
            <path
              d="M64 122 L120 144 L138 214 L102 214 Z"
              fill="#fdf6e7"
              stroke="#e2cfa9"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M176 122 L120 144 L102 214 L138 214 Z"
              fill="#faf0dc"
              stroke="#e2cfa9"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </motion.g>

          {/* Ribbon Bow + Tails */}
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.1, type: 'spring', stiffness: 220, damping: 16 }}
            style={{ transformOrigin: '120px 172px' }}
          >
            <motion.g
              animate={prefersReduced ? {} : { rotate: [-1.5, 1.5, -1.5] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '120px 172px' }}
            >
              {/* Ribbon tails */}
              <path d="M116 174 Q104 196 96 208" stroke="#f09c9c" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M124 174 Q136 196 144 208" stroke="#f09c9c" strokeWidth="5.5" strokeLinecap="round" />
              {/* Wrap band */}
              <path d="M100 172 Q120 180 140 172" stroke="#f09c9c" strokeWidth="7" strokeLinecap="round" />
              {/* Bow loops */}
              <ellipse cx="106" cy="171" rx="12" ry="7" fill="#f5b8b8" transform="rotate(-20 106 171)" />
              <ellipse cx="134" cy="171" rx="12" ry="7" fill="#f5b8b8" transform="rotate(20 134 171)" />
              <circle cx="120" cy="172" r="5.5" fill="#e9969e" />
            </motion.g>
          </motion.g>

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
          fontSize: 'clamp(1.6rem, 4.2vw, 2.15rem)',
          color: '#3c342e',
          lineHeight: 1.3,
          maxWidth: '490px',
          marginBottom: '1.6rem',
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
