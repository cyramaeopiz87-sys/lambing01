import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const FLOWERS = [
  {
    id: 'daisy',
    name: 'daisy',
    message: "this one's for you, bub.",
    petalColor: '#fff9eb',
    centerColor: '#f5c75d',
    stemHeight: 92,
  },
  {
    id: 'tulip',
    name: 'tulip',
    message: 'hope this makes your day a little nicer.',
    petalColor: '#f4b3b8',
    centerColor: '#e9969e',
    stemHeight: 106,
  },
  {
    id: 'lavender',
    name: 'lavender',
    message: 'a tiny flower break hehe.',
    petalColor: '#cbb7ea',
    centerColor: '#b39cd8',
    stemHeight: 98,
  },
  {
    id: 'buttercup',
    name: 'buttercup',
    message: 'you deserve little happy things too.',
    petalColor: '#fde28a',
    centerColor: '#f3b652',
    stemHeight: 88,
  },
];

export default function BloomingScene({ onNext }) {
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
          marginBottom: '0.8rem',
        }}
      >
        tap the flowers as they bloom ♡
      </motion.p>

      {/* Floating message area */}
      <div style={{ minHeight: '72px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.2rem' }}>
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
          gap: 'clamp(1rem, 4vw, 2.2rem)',
          marginBottom: '2.2rem',
          minHeight: '160px',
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
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{
                delay: 0.3 + idx * 0.22,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -8, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                transformOrigin: 'bottom center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                filter: isSelected
                  ? 'drop-shadow(0 10px 16px rgba(244, 198, 104, 0.5))'
                  : 'drop-shadow(0 6px 10px rgba(60, 52, 46, 0.1))',
              }}
            >
              <svg width="64" height={flower.stemHeight + 44} viewBox={`0 0 64 ${flower.stemHeight + 44}`} fill="none">
                {/* Stem */}
                <path
                  d={`M32 ${flower.stemHeight + 40} Q35 ${flower.stemHeight / 2 + 24} 32 34`}
                  stroke="#68955e"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {/* Leaf */}
                <path
                  d={`M32 ${flower.stemHeight + 6} Q48 ${flower.stemHeight - 6} 46 ${flower.stemHeight + 10} Q39 ${flower.stemHeight + 16} 32 ${flower.stemHeight + 6}`}
                  fill="#83b075"
                />
                {/* Bloom */}
                <g transform="translate(32, 30)">
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <ellipse
                      key={deg}
                      cx="0"
                      cy="-13"
                      rx="8"
                      ry="12"
                      fill={flower.petalColor}
                      stroke="rgba(60,52,46,0.08)"
                      strokeWidth="1"
                      transform={`rotate(${deg})`}
                    />
                  ))}
                  <circle cx="0" cy="0" r="8" fill={flower.centerColor} />
                </g>
              </svg>
              <span
                style={{
                  marginTop: '0.25rem',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: isVisited ? '#537a4e' : '#7a6c61',
                  opacity: isVisited ? 1 : 0.75,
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
        transition={{ delay: 1.3 }}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.96 }}
      >
        <span>keep walking →</span>
      </motion.button>
    </motion.section>
  );
}
