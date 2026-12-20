import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

function Rose({ x, y, scale = 1, rotate = 0, outer, mid, inner, delay }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      <motion.g
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale, opacity: 1 }}
        transition={{ delay, type: 'spring', stiffness: 185, damping: 15 }}
        style={{ transformOrigin: '0px 0px' }}
      >
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <path
            key={deg}
            d="M0 -4 C-11 -6 -14 -19 0 -21 C14 -19 11 -6 0 -4 Z"
            fill={outer}
            stroke="rgba(60,52,46,0.08)"
            strokeWidth="0.7"
            transform={`rotate(${deg})`}
          />
        ))}
        {[30, 90, 150, 210, 270, 330].map((deg) => (
          <path
            key={deg}
            d="M0 -2 C-8 -4 -10 -14 0 -15 C10 -14 8 -4 0 -2 Z"
            fill={mid}
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="6" fill={inner} />
        <path
          d="M-3 -1 Q0 -4.5 3 -1 Q1.2 2.5 -2.2 1.2"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
      </motion.g>
    </g>
  );
}

function Tulip({ x, y, scale = 1, rotate = 0, color, highlight, delay }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      <motion.g
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale, opacity: 1 }}
        transition={{ delay, type: 'spring', stiffness: 190, damping: 14 }}
        style={{ transformOrigin: '0px 8px' }}
      >
        <path
          d="M0 11 C-15 11 -17 -7 -9 -20 C-3 -14 -1 -9 0 -18 C1 -9 3 -14 9 -20 C17 -7 15 11 0 11 Z"
          fill={color}
          stroke="rgba(60,52,46,0.08)"
          strokeWidth="0.8"
        />
        <path
          d="M0 11 C-8 11 -10 -3 -4 -16 C-1 -9 1 -9 4 -16 C10 -3 8 11 0 11 Z"
          fill={highlight}
        />
      </motion.g>
    </g>
  );
}

function Daisy({ x, y, scale = 1, rotate = 0, delay }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      <motion.g
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale, opacity: 1 }}
        transition={{ delay, type: 'spring', stiffness: 210, damping: 15 }}
        style={{ transformOrigin: '0px 0px' }}
      >
        {Array.from({ length: 12 }, (_, i) => i * 30).map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-11.5"
            rx="3.4"
            ry="9.5"
            fill="#fffdf7"
            stroke="rgba(60,52,46,0.07)"
            strokeWidth="0.6"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="6" fill="#f5c75d" />
        <circle cx="-1.5" cy="-1.5" r="1.8" fill="#fae19c" />
      </motion.g>
    </g>
  );
}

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
      <div style={{ position: 'relative', width: '290px', height: '290px', marginBottom: '0.75rem' }}>
        <svg viewBox="0 0 260 270" fill="none" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
          <defs>
            <linearGradient id="kraftBack" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f5e7ce" />
              <stop offset="100%" stopColor="#e5cda6" />
            </linearGradient>
            <linearGradient id="kraftLeft" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fffaf0" />
              <stop offset="100%" stopColor="#f0dec0" />
            </linearGradient>
            <linearGradient id="kraftRight" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fdf4e3" />
              <stop offset="100%" stopColor="#e7d1ad" />
            </linearGradient>
            <filter id="bouquetShadow" x="-15%" y="-10%" width="130%" height="130%">
              <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#3c342e" floodOpacity="0.14" />
            </filter>
          </defs>

          <g filter="url(#bouquetShadow)">
            {/* Back Kraft Wrapping Paper */}
            <motion.path
              d="M42 96 L130 30 L218 96 L150 238 L110 238 Z"
              fill="url(#kraftBack)"
              stroke="#d7bc93"
              strokeWidth="1.6"
              strokeLinejoin="round"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.65 }}
              style={{ transformOrigin: '130px 160px' }}
            />
            {/* Inner Soft Tissue Layer */}
            <motion.path
              d="M56 100 L130 46 L204 100 L146 234 L114 234 Z"
              fill="#fffbf2"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.18, duration: 0.65 }}
              style={{ transformOrigin: '130px 160px' }}
            />

            {/* Organized Stems Gathering */}
            <motion.g
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.75, ease: 'easeOut' }}
              style={{ transformOrigin: '130px 238px' }}
            >
              <path d="M130 238 L130 72" stroke="#557d50" strokeWidth="4" strokeLinecap="round" />
              <path d="M130 238 L92 84" stroke="#628e57" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M130 238 L168 84" stroke="#628e57" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M130 238 L72 114" stroke="#6e9b62" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M130 238 L188 114" stroke="#6e9b62" strokeWidth="3.2" strokeLinecap="round" />
            </motion.g>

            {/* Eucalyptus & Garden Greenery */}
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.7, ease: 'easeOut' }}
              style={{ transformOrigin: '130px 150px' }}
            >
              <path d="M130 156 Q66 122 44 86 Q86 92 130 144" fill="#7aa86d" />
              <path d="M130 156 Q194 122 216 86 Q174 92 130 144" fill="#6b995f" />
              <path d="M130 144 Q94 82 86 42 Q116 68 130 132" fill="#88b67b" />
              <path d="M130 144 Q166 82 174 42 Q144 68 130 132" fill="#77a56a" />
              <ellipse cx="62" cy="74" rx="7.5" ry="4.5" fill="#9bc48e" transform="rotate(-30 62 74)" />
              <ellipse cx="198" cy="74" rx="7.5" ry="4.5" fill="#9bc48e" transform="rotate(30 198 74)" />
            </motion.g>

            {/* Composed Flower Varieties */}
            <Tulip x={88} y={76} scale={0.96} rotate={-16} color="#f4adb6" highlight="#f9cad0" delay={0.4} />
            <Tulip x={172} y={76} scale={0.96} rotate={16} color="#cbb7ea" highlight="#e2d6f6" delay={0.48} />
            <Rose x={130} y={64} scale={1.15} outer="#f5b5bc" mid="#f9cdd2" inner="#fde4e7" delay={0.58} />
            <Rose x={96} y={108} scale={0.98} rotate={-10} outer="#fde184" mid="#fef0b8" inner="#f5c75d" delay={0.68} />
            <Rose x={164} y={108} scale={0.98} rotate={10} outer="#f7c59f" mid="#fbe0ca" inner="#f4a872" delay={0.76} />
            <Daisy x={70} y={114} scale={0.92} rotate={-12} delay={0.86} />
            <Daisy x={190} y={114} scale={0.92} rotate={12} delay={0.92} />
            <Daisy x={130} y={104} scale={0.88} delay={0.98} />

            {/* Delicate Baby's Breath Filler */}
            {[
              { x: 62, y: 90 },
              { x: 110, y: 46 },
              { x: 150, y: 46 },
              { x: 198, y: 90 },
              { x: 84, y: 128 },
              { x: 176, y: 128 },
            ].map((dot, idx) => (
              <motion.circle
                key={idx}
                cx={dot.x}
                cy={dot.y}
                r="3.2"
                fill="#fffdf7"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.95 }}
                transition={{ delay: 1.0 + idx * 0.04, duration: 0.3 }}
                style={{ transformOrigin: `${dot.x}px ${dot.y}px` }}
              />
            ))}

            {/* Front Layered Wrapping Paper Folds */}
            <motion.g
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.65 }}
            >
              <path
                d="M58 128 L130 158 L148 238 L112 238 Z"
                fill="url(#kraftLeft)"
                stroke="#d7bc93"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M202 128 L130 158 L112 238 L148 238 Z"
                fill="url(#kraftRight)"
                stroke="#d7bc93"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Tasteful Ribbon Bow & Flowing Tails */}
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.15, type: 'spring', stiffness: 220, damping: 16 }}
              style={{ transformOrigin: '130px 186px' }}
            >
              <motion.g
                animate={prefersReduced ? {} : { rotate: [-1.5, 1.5, -1.5] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '130px 186px' }}
              >
                <path d="M125 188 Q112 212 102 226" stroke="#eba0a0" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M135 188 Q148 212 158 226" stroke="#eba0a0" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M108 186 Q130 194 152 186" stroke="#eba0a0" strokeWidth="7" strokeLinecap="round" />
                <ellipse cx="115" cy="185" rx="13" ry="7.5" fill="#f5b8b8" transform="rotate(-20 115 185)" />
                <ellipse cx="145" cy="185" rx="13" ry="7.5" fill="#f5b8b8" transform="rotate(20 145 185)" />
                <circle cx="130" cy="186" r="5.5" fill="#e6929a" />
              </motion.g>
            </motion.g>
          </g>

          {/* Subtle Sparkles */}
          {[
            { x: 40, y: 46, delay: 1.2 },
            { x: 220, y: 48, delay: 1.45 },
            { x: 130, y: 12, delay: 1.65 },
            { x: 46, y: 148, delay: 1.85 },
            { x: 214, y: 146, delay: 2.05 },
          ].map((s, idx) => (
            <motion.path
              key={idx}
              d={`M${s.x} ${s.y - 6} L${s.x + 1.8} ${s.y - 1.8} L${s.x + 6} ${s.y} L${s.x + 1.8} ${s.y + 1.8} L${s.x} ${s.y + 6} L${s.x - 1.8} ${s.y + 1.8} L${s.x - 6} ${s.y} L${s.x - 1.8} ${s.y - 1.8} Z`}
              fill="#fde4a6"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.1, 0.7, 1.05, 0], opacity: [0, 1, 0.5, 1, 0] }}
              transition={{ delay: s.delay, duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: `${s.x}px ${s.y}px` }}
            />
          ))}
        </svg>
      </div>

      <motion.p
        className="handwritten"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.85 }}
        style={{
          fontSize: 'clamp(1.55rem, 4vw, 2.1rem)',
          color: '#3c342e',
          lineHeight: 1.3,
          maxWidth: '490px',
          marginBottom: '1.5rem',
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
        transition={{ delay: 2.0 }}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.96 }}
      >
        <span>one last thing...</span>
      </motion.button>
    </motion.section>
  );
}
