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
            d="M0 -4 C-10 -6 -13 -18 0 -20 C13 -18 10 -6 0 -4 Z"
            fill={outer}
            stroke="rgba(60,52,46,0.08)"
            strokeWidth="0.7"
            transform={`rotate(${deg})`}
          />
        ))}
        {[30, 90, 150, 210, 270, 330].map((deg) => (
          <path
            key={deg}
            d="M0 -2 C-7 -4 -9 -13 0 -14 C9 -13 7 -4 0 -2 Z"
            fill={mid}
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="5.5" fill={inner} />
        <path d="M-2.5 -1 Q0 -4 2.5 -1 Q1 2 -2 1" stroke="rgba(255,255,255,0.55)" strokeWidth="1.1" fill="none" strokeLinecap="round" />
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
          d="M0 10 C-14 10 -16 -7 -9 -19 C-3 -13 -1 -9 0 -17 C1 -9 3 -13 9 -19 C16 -7 14 10 0 10 Z"
          fill={color}
          stroke="rgba(60,52,46,0.08)"
          strokeWidth="0.8"
        />
        <path
          d="M0 10 C-8 10 -10 -3 -4 -15 C-1 -9 1 -9 4 -15 C10 -3 8 10 0 10 Z"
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
        {Array.from({ length: 10 }, (_, i) => i * 36).map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-11"
            rx="3.8"
            ry="9.5"
            fill="#fffdf7"
            stroke="rgba(60,52,46,0.07)"
            strokeWidth="0.7"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="6" fill="#f5c75d" />
        <circle cx="-1.5" cy="-1.5" r="1.6" fill="#fae19c" />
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
      <div style={{ position: 'relative', width: '280px', height: '280px', marginBottom: '0.75rem' }}>
        <svg viewBox="0 0 260 270" fill="none" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
          {/* Back Kraft/Cream Wrapping Paper */}
          <motion.path
            d="M44 96 L130 34 L216 96 L150 236 L110 236 Z"
            fill="#f2e2c6"
            stroke="#dcc39d"
            strokeWidth="1.8"
            strokeLinejoin="round"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.65 }}
            style={{ transformOrigin: '130px 160px' }}
          />
          {/* Inner Soft Tissue Layer */}
          <motion.path
            d="M58 100 L130 48 L202 100 L146 232 L114 232 Z"
            fill="#fbf4e6"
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
            style={{ transformOrigin: '130px 236px' }}
          >
            <path d="M130 236 L130 72" stroke="#557d50" strokeWidth="4" strokeLinecap="round" />
            <path d="M130 236 L94 84" stroke="#628e57" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M130 236 L166 84" stroke="#628e57" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M130 236 L74 114" stroke="#6e9b62" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M130 236 L186 114" stroke="#6e9b62" strokeWidth="3.2" strokeLinecap="round" />
          </motion.g>

          {/* Eucalyptus & Garden Greenery */}
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.7, ease: 'easeOut' }}
            style={{ transformOrigin: '130px 150px' }}
          >
            <path d="M130 156 Q68 122 46 86 Q86 92 130 144" fill="#7aa86d" />
            <path d="M130 156 Q192 122 214 86 Q174 92 130 144" fill="#6b995f" />
            <path d="M130 144 Q94 82 86 44 Q116 68 130 132" fill="#88b67b" />
            <path d="M130 144 Q166 82 174 44 Q144 68 130 132" fill="#77a56a" />
            {/* Small eucalyptus leaves */}
            <ellipse cx="64" cy="76" rx="7" ry="4.5" fill="#9bc48e" transform="rotate(-30 64 76)" />
            <ellipse cx="196" cy="76" rx="7" ry="4.5" fill="#9bc48e" transform="rotate(30 196 76)" />
          </motion.g>

          {/* Composed Flower Varieties */}
          <Tulip x={90} y={76} scale={0.95} rotate={-16} color="#f4adb6" highlight="#f9cad0" delay={0.4} />
          <Tulip x={170} y={76} scale={0.95} rotate={16} color="#cbb7ea" highlight="#e2d6f6" delay={0.48} />
          <Rose x={130} y={66} scale={1.12} outer="#f5b5bc" mid="#f9cdd2" inner="#fde4e7" delay={0.58} />
          <Rose x={98} y={108} scale={0.96} rotate={-10} outer="#fde184" mid="#fef0b8" inner="#f5c75d" delay={0.68} />
          <Rose x={162} y={108} scale={0.96} rotate={10} outer="#f7c59f" mid="#fbe0ca" inner="#f4a872" delay={0.76} />
          <Daisy x={72} y={114} scale={0.92} rotate={-12} delay={0.86} />
          <Daisy x={188} y={114} scale={0.92} rotate={12} delay={0.92} />
          <Daisy x={130} y={104} scale={0.86} delay={0.98} />

          {/* Delicate Baby's Breath Filler */}
          {[
            { x: 64, y: 90 },
            { x: 110, y: 48 },
            { x: 150, y: 48 },
            { x: 196, y: 90 },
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
              d="M60 128 L130 156 L148 236 L112 236 Z"
              fill="#fdf6e7"
              stroke="#dfc9a6"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M200 128 L130 156 L112 236 L148 236 Z"
              fill="#faf0dc"
              stroke="#dfc9a6"
              strokeWidth="1.8"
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
              {/* Little gift tag */}
              <g transform="translate(148, 198) rotate(12)">
                <rect x="0" y="0" width="32" height="16" rx="4" fill="#fffdf7" stroke="#e2cfa9" strokeWidth="1.2" />
                <text x="16" y="11" textAnchor="middle" fontSize="7.5" fill="#6b5e55" fontFamily="Caveat, cursive">
                  for you ♡
                </text>
              </g>
            </motion.g>
          </motion.g>

          {/* Subtle Sparkles */}
          {[
            { x: 42, y: 46, delay: 1.2 },
            { x: 218, y: 48, delay: 1.45 },
            { x: 130, y: 14, delay: 1.65 },
            { x: 48, y: 148, delay: 1.85 },
            { x: 212, y: 146, delay: 2.05 },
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
