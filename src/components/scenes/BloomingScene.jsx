import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

const FLOWERS = [
  {
    id: 'daisy',
    name: 'daisy',
    message: "this one's for you, bub.",
    stemHeight: 84,
    offsetY: 8,
    swayDuration: 4.2,
  },
  {
    id: 'tulip',
    name: 'tulip',
    message: 'hope this makes your day a little nicer.',
    stemHeight: 98,
    offsetY: -4,
    swayDuration: 4.8,
  },
  {
    id: 'lavender',
    name: 'lavender',
    message: 'a tiny flower break hehe.',
    stemHeight: 102,
    offsetY: -8,
    swayDuration: 4.5,
  },
  {
    id: 'buttercup',
    name: 'buttercup',
    message: 'you deserve little happy things too.',
    stemHeight: 82,
    offsetY: 6,
    swayDuration: 5.1,
  },
];

function FlowerIllustration({ id, stemHeight, delay, prefersReduced }) {
  const topY = 38;
  const bottomY = stemHeight + 44;

  return (
    <svg
      width="78"
      height={bottomY + 8}
      viewBox={`0 0 78 ${bottomY + 8}`}
      fill="none"
      style={{ overflow: 'visible' }}
    >
      {/* Soft ground tuft */}
      <ellipse cx="39" cy={bottomY + 2} rx="14" ry="4" fill="#6b965d" opacity="0.35" />

      {/* Stem */}
      <motion.path
        d={`M39 ${bottomY} Q42 ${(bottomY + topY) / 2} 39 ${topY}`}
        stroke="#649159"
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay, duration: 0.65, ease: 'easeOut' }}
      />

      {/* Leaves */}
      <motion.path
        d={`M39 ${bottomY - 18} Q20 ${bottomY - 32} 22 ${bottomY - 14} Q30 ${bottomY - 8} 39 ${bottomY - 18}`}
        fill="#82b073"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: delay + 0.35, duration: 0.45, ease: 'easeOut' }}
        style={{ transformOrigin: `39px ${bottomY - 18}px` }}
      />
      <motion.path
        d={`M39 ${bottomY - 28} Q58 ${bottomY - 42} 56 ${bottomY - 24} Q48 ${bottomY - 18} 39 ${bottomY - 28}`}
        fill="#72a064"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: delay + 0.45, duration: 0.45, ease: 'easeOut' }}
        style={{ transformOrigin: `39px ${bottomY - 28}px` }}
      />

      {/* Distinct Flower Head */}
      <g transform={`translate(39, ${topY})`}>
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            delay: delay + 0.55,
            type: 'spring',
            stiffness: 220,
            damping: 15,
          }}
          style={{ transformOrigin: '0px 0px' }}
        >
        <motion.g
          animate={prefersReduced ? {} : { rotate: [-2.5, 2.5, -2.5] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          {id === 'daisy' && (
            <>
              {Array.from({ length: 10 }, (_, i) => i * 36).map((deg) => (
                <ellipse
                  key={deg}
                  cx="0"
                  cy="-14"
                  rx="5.2"
                  ry="12"
                  fill="#fffaf0"
                  stroke="rgba(60,52,46,0.08)"
                  strokeWidth="0.9"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx="0" cy="0" r="8.5" fill="#f5c75d" />
              <circle cx="-2" cy="-2" r="2.2" fill="#fae19c" />
            </>
          )}

          {id === 'tulip' && (
            <>
              <path
                d="M0 10 C-15 10 -18 -8 -10 -20 C-4 -14 -2 -10 0 -18 C2 -10 4 -14 10 -20 C18 -8 15 10 0 10 Z"
                fill="#f4adb6"
                stroke="rgba(60,52,46,0.08)"
                strokeWidth="1"
              />
              <path
                d="M0 10 C-9 10 -11 -4 -5 -16 C-1 -10 1 -10 5 -16 C11 -4 9 10 0 10 Z"
                fill="#f8c8ce"
              />
            </>
          )}

          {id === 'lavender' && (
            <>
              {[
                { x: 0, y: -22, r: 5 },
                { x: -5, y: -15, r: 4.8 },
                { x: 5, y: -15, r: 4.8 },
                { x: -6, y: -7, r: 5.2 },
                { x: 6, y: -7, r: 5.2 },
                { x: 0, y: -11, r: 5.2 },
                { x: -4, y: 1, r: 4.8 },
                { x: 4, y: 1, r: 4.8 },
              ].map((bud, i) => (
                <circle
                  key={i}
                  cx={bud.x}
                  cy={bud.y}
                  r={bud.r}
                  fill={i % 2 === 0 ? '#cbb7ea' : '#b79ee0'}
                />
              ))}
            </>
          )}

          {id === 'buttercup' && (
            <>
              {[0, 72, 144, 216, 288].map((deg) => (
                <circle
                  key={deg}
                  cx="0"
                  cy="-10"
                  r="10.5"
                  fill="#fde184"
                  stroke="rgba(60,52,46,0.07)"
                  strokeWidth="0.9"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx="0" cy="0" r="6.5" fill="#f2b24c" />
            </>
          )}
        </motion.g>
        </motion.g>
      </g>
    </svg>
  );
}

export default function BloomingScene({ onNext }) {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState(null);
  const [visited, setVisited] = useState(new Set());

  const activeFlower = FLOWERS.find((f) => f.id === selectedId);

  const handleSelect = (id) => {
    setSelectedId(id);
    setVisited((prev) => new Set(prev).add(id));
  };

  return (
    <motion.section
      className="scene-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -18, transition: { duration: 0.55 } }}
      transition={{ duration: 0.8 }}
    >
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{
          fontSize: 'clamp(1rem, 2.5vw, 1.15rem)',
          color: '#5d5148',
          fontWeight: 600,
          marginBottom: '0.75rem',
        }}
      >
        tap the flowers as they bloom ♡
      </motion.p>

      {/* Floating message area */}
      <div
        style={{
          minHeight: '72px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1rem',
        }}
      >
        <AnimatePresence mode="wait">
          {activeFlower ? (
            <motion.div
              key={activeFlower.id}
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              style={{
                background: 'rgba(253, 248, 238, 0.92)',
                border: '1.5px solid rgba(127, 168, 121, 0.35)',
                borderRadius: '18px',
                padding: '0.75rem 1.4rem',
                boxShadow: '0 10px 24px rgba(60, 52, 46, 0.08)',
              }}
            >
              <p className="handwritten" style={{ fontSize: '1.65rem', color: '#3c342e' }}>
                “{activeFlower.message}”
              </p>
            </motion.div>
          ) : (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              style={{ fontSize: '0.92rem', color: '#7a6c61' }}
            >
              ({visited.size}/4 discovered)
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive Flowers Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: 'clamp(0.5rem, 3vw, 1.8rem)',
          marginBottom: '2rem',
          minHeight: '175px',
          width: '100%',
        }}
      >
        {FLOWERS.map((flower, idx) => {
          const isSelected = selectedId === flower.id;
          const isVisited = visited.has(flower.id);
          return (
            <motion.button
              key={flower.id}
              type="button"
              onClick={() => handleSelect(flower.id)}
              aria-label={`Inspect ${flower.name}`}
              whileHover={{ y: -6, scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transform: `translateY(${flower.offsetY}px)`,
                filter: isSelected
                  ? 'drop-shadow(0 10px 18px rgba(244, 198, 104, 0.55))'
                  : 'drop-shadow(0 6px 10px rgba(60, 52, 46, 0.08))',
              }}
            >
              <FlowerIllustration
                id={flower.id}
                stemHeight={flower.stemHeight}
                delay={0.2 + idx * 0.2}
                prefersReduced={prefersReduced}
              />
              <span
                style={{
                  marginTop: '0.35rem',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: isVisited ? '#537a4e' : '#7a6c61',
                  opacity: isVisited ? 1 : 0.78,
                }}
              >
                {isVisited ? `✓ ${flower.name}` : flower.name}
              </span>
            </motion.button>
          );
        })}
      </div>

      <motion.button
        type="button"
        className="soft-btn"
        onClick={onNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.25 }}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.96 }}
      >
        <span>keep walking →</span>
      </motion.button>
    </motion.section>
  );
}
