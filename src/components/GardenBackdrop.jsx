import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const SKY_THEMES = {
  opening: 'linear-gradient(180deg, #e8f3ea 0%, #f6f3df 52%, #f9ebd2 100%)',
  envelope: 'linear-gradient(180deg, #e4f1e8 0%, #f8f2dc 55%, #f9e6c9 100%)',
  blooming: 'linear-gradient(180deg, #dcf0ea 0%, #f5f5dc 50%, #fae7c8 100%)',
  interruption: 'linear-gradient(180deg, #e4f0e4 0%, #faf3dc 55%, #f7e4c6 100%)',
  bouquet: 'linear-gradient(180deg, #fdebd3 0%, #f9e3c6 50%, #f4d2b5 100%)',
  sunset: 'linear-gradient(180deg, #f3b89a 0%, #f6cfa2 45%, #e8a798 78%, #c9929e 100%)',
};

const CLOUDS = [
  { id: 1, top: '8%', width: 150, duration: 58, delay: 0, opacity: 0.72 },
  { id: 2, top: '16%', width: 110, duration: 46, delay: -18, opacity: 0.55 },
  { id: 3, top: '11%', width: 190, duration: 72, delay: -34, opacity: 0.62 },
];

const PETALS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${(i * 7.3 + 4) % 96}%`,
  size: 8 + (i % 4) * 3,
  duration: 10 + (i % 5) * 2.5,
  delay: -(i * 1.4),
  drift: (i % 2 === 0 ? 1 : -1) * (25 + (i % 3) * 15),
  color: i % 3 === 0 ? '#f6cbd1' : i % 3 === 1 ? '#fde4a6' : '#e4d8f5',
}));

const BUTTERFLIES = [
  { id: 1, x: '16%', y: '28%', color: '#f4b9b8', accent: '#fbe2c4', scale: 0.95, duration: 11 },
  { id: 2, x: '78%', y: '24%', color: '#d7c4f0', accent: '#f9e9c8', scale: 0.85, duration: 13 },
  { id: 3, x: '68%', y: '56%', color: '#fad69b', accent: '#fff4d9', scale: 0.78, duration: 9.5 },
];

const FIREFLIES = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 6.5 + 5) % 92}%`,
  top: `${25 + ((i * 11) % 58)}%`,
  size: 4 + (i % 3) * 2,
  duration: 3.2 + (i % 4) * 0.9,
  delay: (i % 5) * 0.5,
}));

export default function GardenBackdrop({ scene }) {
  const prefersReduced = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const isSunset = scene === 'sunset';

  useEffect(() => {
    if (prefersReduced) return;
    const handleMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setPointer({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [prefersReduced]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* Sky */}
      <motion.div
        animate={{ background: SKY_THEMES[scene] || SKY_THEMES.opening }}
        transition={{ duration: 1.8, ease: 'easeInOut' }}
        style={{ position: 'absolute', inset: 0 }}
      />

      {/* Soft Sun / Sunset Glow */}
      <motion.div
        animate={{
          top: isSunset ? '46%' : '10%',
          right: isSunset ? '16%' : '14%',
          scale: isSunset ? 1.45 : 1,
          background: isSunset
            ? 'radial-gradient(circle, rgba(255,196,120,0.85) 0%, rgba(246,158,120,0.38) 45%, rgba(246,158,120,0) 72%)'
            : 'radial-gradient(circle, rgba(255,244,196,0.92) 0%, rgba(255,233,173,0.36) 45%, rgba(255,233,173,0) 72%)',
        }}
        transition={{ duration: 2.2, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          width: '260px',
          height: '260px',
          borderRadius: '50%',
          filter: 'blur(6px)',
        }}
      />

      {/* Drifting Clouds */}
      {CLOUDS.map((cloud) => (
        <motion.div
          key={cloud.id}
          initial={{ x: '-20vw' }}
          animate={
            prefersReduced
              ? { x: '25vw', opacity: isSunset ? 0.35 : cloud.opacity }
              : {
                  x: ['-22vw', '115vw'],
                  opacity: isSunset ? 0.38 : cloud.opacity,
                }
          }
          transition={{
            x: {
              duration: cloud.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: cloud.delay,
            },
            opacity: { duration: 1.6 },
          }}
          style={{
            position: 'absolute',
            top: cloud.top,
            width: cloud.width,
          }}
        >
          <svg viewBox="0 0 180 70" fill="none" style={{ width: '100%', height: 'auto' }}>
            <path
              d="M32 54h112c14 0 24-9 24-21 0-11-8-20-19-21-4-11-15-19-28-19-12 0-23 7-27 17-4-2-9-4-14-4-13 0-24 10-25 23-10 2-17 10-17 19 0 3 2 6 6 6z"
              fill={isSunset ? '#ffe6d4' : '#ffffff'}
              fillOpacity="0.82"
            />
          </svg>
        </motion.div>
      ))}

      {/* Back Hill (Parallax Layer 1) */}
      <motion.div
        animate={{
          x: prefersReduced ? 0 : pointer.x * -10,
          y: prefersReduced ? 0 : pointer.y * -4,
        }}
        transition={{ type: 'spring', stiffness: 45, damping: 20 }}
        style={{
          position: 'absolute',
          bottom: '-2%',
          left: '-5%',
          right: '-5%',
          height: '38vh',
        }}
      >
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
          <motion.path
            animate={{ fill: isSunset ? '#8a9c73' : '#b7d3a8' }}
            transition={{ duration: 1.8 }}
            d="M0,160 C320,70 520,220 860,140 C1120,78 1280,150 1440,120 L1440,320 L0,320 Z"
          />
        </svg>
      </motion.div>

      {/* Mid Hill (Parallax Layer 2) */}
      <motion.div
        animate={{
          x: prefersReduced ? 0 : pointer.x * -18,
          y: prefersReduced ? 0 : pointer.y * -7,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 22 }}
        style={{
          position: 'absolute',
          bottom: '-3%',
          left: '-5%',
          right: '-5%',
          height: '28vh',
        }}
      >
        <svg viewBox="0 0 1440 280" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
          <motion.path
            animate={{ fill: isSunset ? '#70895c' : '#9cc28c' }}
            transition={{ duration: 1.8 }}
            d="M0,120 C260,190 580,50 920,130 C1160,185 1320,90 1440,130 L1440,280 L0,280 Z"
          />
        </svg>
      </motion.div>

      {/* Foreground Meadow (Parallax Layer 3) */}
      <motion.div
        animate={{
          x: prefersReduced ? 0 : pointer.x * -26,
          y: prefersReduced ? 0 : pointer.y * -10,
        }}
        transition={{ type: 'spring', stiffness: 55, damping: 24 }}
        style={{
          position: 'absolute',
          bottom: '-4%',
          left: '-6%',
          right: '-6%',
          height: '18vh',
        }}
      >
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
          <motion.path
            animate={{ fill: isSunset ? '#587148' : '#82b073' }}
            transition={{ duration: 1.8 }}
            d="M0,70 C360,20 720,115 1080,55 C1260,25 1360,65 1440,50 L1440,200 L0,200 Z"
          />
        </svg>
      </motion.div>

      {/* Floating Petals */}
      {!prefersReduced &&
        PETALS.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: '-8vh', x: 0, rotate: 0, opacity: 0 }}
            animate={{
              y: ['-8vh', '105vh'],
              x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4],
              rotate: [0, 140, 290],
              opacity: [0, 0.85, 0.85, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'linear',
            }}
            style={{
              position: 'absolute',
              left: p.left,
              width: p.size,
              height: p.size * 0.72,
              borderRadius: '65% 35% 65% 35%',
              backgroundColor: p.color,
              boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
            }}
          />
        ))}

      {/* Butterflies (fly away at sunset) */}
      {BUTTERFLIES.map((b) => (
        <motion.div
          key={b.id}
          animate={
            isSunset
              ? {
                  x: '115vw',
                  y: '-25vh',
                  opacity: 0,
                }
              : prefersReduced
                ? { x: 0, y: 0, opacity: 0.9 }
                : {
                    x: [0, 32, -18, 24, 0],
                    y: [0, -24, -8, -30, 0],
                    opacity: 0.92,
                  }
          }
          transition={
            isSunset
              ? { duration: 2.8, ease: 'easeIn' }
              : {
                  duration: b.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
          style={{
            position: 'absolute',
            left: b.x,
            top: b.y,
            transform: `scale(${b.scale})`,
          }}
        >
          <motion.svg
            width="36"
            height="32"
            viewBox="0 0 36 32"
            animate={prefersReduced ? {} : { scaleX: [1, 0.35, 1] }}
            transition={{ duration: 0.42, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ellipse cx="11" cy="12" rx="9" ry="7" fill={b.color} transform="rotate(-22 11 12)" />
            <ellipse cx="25" cy="12" rx="9" ry="7" fill={b.color} transform="rotate(22 25 12)" />
            <ellipse cx="12" cy="21" rx="6" ry="5" fill={b.accent} transform="rotate(16 12 21)" />
            <ellipse cx="24" cy="21" rx="6" ry="5" fill={b.accent} transform="rotate(-16 24 21)" />
            <rect x="17" y="8" width="2" height="16" rx="1" fill="#5b4d44" />
          </motion.svg>
        </motion.div>
      ))}

      {/* Sunset Fireflies */}
      {isSunset &&
        !prefersReduced &&
        FIREFLIES.map((f) => (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.95, 0.25, 0.9, 0],
              scale: [0.6, 1.2, 0.8, 1.1, 0.6],
              y: [0, -14, 6, -10, 0],
            }}
            transition={{
              duration: f.duration,
              repeat: Infinity,
              delay: f.delay,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              left: f.left,
              top: f.top,
              width: f.size,
              height: f.size,
              borderRadius: '50%',
              backgroundColor: '#fff2a6',
              boxShadow: '0 0 12px 4px rgba(255, 232, 130, 0.7)',
            }}
          />
        ))}
    </div>
  );
}
