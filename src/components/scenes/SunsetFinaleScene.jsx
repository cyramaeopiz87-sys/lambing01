import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

function SunsetCharacters({ prefersReduced }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      style={{
        width: 'clamp(210px, 48vw, 280px)',
        margin: '14px auto 8px',
        filter: 'drop-shadow(0 10px 22px rgba(60, 38, 32, 0.22))',
      }}
    >
      <svg viewBox="0 0 260 170" fill="none" style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
        <ellipse cx="130" cy="112" rx="95" ry="48" fill="rgba(255, 214, 150, 0.22)" />
        <ellipse cx="128" cy="160" rx="76" ry="8" fill="rgba(72, 52, 42, 0.16)" />

        {/* GIRL (Left, back facing viewer, looking at sunset) */}
        <g transform="translate(86, 36)">
          <rect x="-9" y="88" width="6.5" height="34" rx="3" fill="#e8c3b0" />
          <rect x="2.5" y="88" width="6.5" height="34" rx="3" fill="#e8c3b0" />
          <ellipse cx="-6" cy="122" rx="5.5" ry="3" fill="#6b5046" />
          <ellipse cx="6" cy="122" rx="5.5" ry="3" fill="#6b5046" />

          <motion.path
            d="M-12 46 L12 46 L18 92 Q0 97 -18 92 Z"
            fill="#f3b5b5"
            stroke="#e59e9e"
            strokeWidth="1.2"
            animate={prefersReduced ? {} : { skewX: [0, 1.4, -0.8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '0px 46px' }}
          />
          <path d="M-13 28 Q0 24 13 28 L14 52 L-14 52 Z" fill="#fdf6e7" />
          <circle cx="0" cy="16" r="13.5" fill="#4f3b34" />
          <motion.path
            d="M-13 14 C-16 30 -15 48 -11 58 Q0 62 11 58 C15 48 16 30 13 14 Z"
            fill="#4f3b34"
            animate={prefersReduced ? {} : { skewX: [0, 2.2, -1, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '0px 14px' }}
          />
          <ellipse cx="0" cy="24" rx="4.5" ry="2.2" fill="#fde4a6" />
        </g>

        {/* BOY (Right, back facing viewer, looking at sunset) */}
        <g transform="translate(168, 28)">
          <rect x="-11" y="76" width="9" height="52" rx="4" fill="#5e6b7a" />
          <rect x="2" y="76" width="9" height="52" rx="4" fill="#5e6b7a" />
          <ellipse cx="-6.5" cy="128" rx="6.5" ry="3.2" fill="#4a3e38" />
          <ellipse cx="6.5" cy="128" rx="6.5" ry="3.2" fill="#4a3e38" />

          <path
            d="M-16 30 Q0 25 16 30 L15 78 Q0 81 -15 78 Z"
            fill="#7c9876"
            stroke="#688363"
            strokeWidth="1.2"
          />
          <path d="M-7 29 Q0 33 7 29" stroke="#fdf6e7" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <circle cx="0" cy="16" r="14" fill="#3c2f2a" />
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
  );
}

export default function SunsetFinaleScene({ onRestart }) {
  const prefersReduced = useReducedMotion();
  const [staying, setStaying] = useState(false);
  const [secretFound, setSecretFound] = useState(false);

  const handleSecretStar = () => {
    if (secretFound) return;
    setSecretFound(true);
    soundEngine.playSecretStar();
  };

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '580px',
        textAlign: 'center',
        position: 'relative',
      }}
    >
      {/* Subtle Secret Star */}
      <motion.button
        type="button"
        onClick={handleSecretStar}
        aria-label="Secret glowing star"
        animate={{ opacity: [0.35, 0.9, 0.35], scale: [1, 1.18, 1] }}
        transition={{ repeat: Infinity, duration: 3.2 }}
        style={{
          position: 'fixed',
          top: '14%',
          left: '12%',
          background: 'transparent',
          fontSize: '1.35rem',
          filter: 'drop-shadow(0 0 10px rgba(255, 229, 153, 0.95))',
          zIndex: 25,
          padding: '8px',
        }}
      >
        ✦
      </motion.button>

      {secretFound && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          style={{
            marginBottom: '14px',
            padding: '14px 18px',
            borderRadius: '20px',
            background: 'rgba(255, 246, 214, 0.95)',
            border: '2px solid #f5b963',
            boxShadow: '0 0 30px rgba(245, 185, 99, 0.45)',
          }}
        >
          <p style={{ fontWeight: 700, color: 'var(--forest)', marginBottom: '4px' }}>
            <Sparkles size={15} style={{ display: 'inline', marginRight: '6px' }} />
            psst... you found the secret ending hehe.
          </p>
          <p style={{ color: 'var(--ink-muted)', fontWeight: 600 }}>
            thanks for exploring my little world, bubba. ♡
          </p>
        </motion.div>
      )}

      {!staying ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0 }}
          style={{
            background: 'rgba(252, 247, 238, 0.92)',
            backdropFilter: 'blur(10px)',
            borderRadius: '26px',
            padding: '22px 22px 18px',
            boxShadow: '0 18px 44px rgba(47, 72, 55, 0.2)',
            textAlign: 'left',
          }}
        >
          <p
            className="handwritten"
            style={{
              fontSize: '1.38rem',
              lineHeight: 1.35,
              color: 'var(--ink)',
              whiteSpace: 'pre-line',
            }}
          >
            {`heyyy bubba,

sooo, that's the end of your tiny adventure HAHAHA.

i hope you had fun exploring this little world. i wanted to make something you could actually play with, laugh at, and enjoy instead of just giving you another ordinary message.

even if this is just a little website, i hope it gave you a little reason to smile today.

don't forget to take care of yourself, okay?

and whenever you need a little break, you can always come back here. ♡`}
          </p>

          <div
            style={{
              marginTop: '20px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              justifyContent: 'center',
            }}
          >
            <motion.button
              type="button"
              onClick={() => setStaying(true)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                padding: '11px 20px',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #f9e6a2 0%, #f5c6aa 100%)',
                color: '#3a2c26',
                fontWeight: 700,
                fontSize: '0.94rem',
              }}
            >
              stay a little longer
            </motion.button>

            <motion.button
              type="button"
              onClick={onRestart}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '11px 20px',
                borderRadius: '999px',
                background: 'rgba(141, 169, 140, 0.2)',
                color: 'var(--forest)',
                fontWeight: 700,
                fontSize: '0.94rem',
              }}
            >
              <RotateCcw size={15} /> visit the garden again
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          style={{
            padding: '12px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <SunsetCharacters prefersReduced={prefersReduced} />
          <p
            style={{
              color: '#fffdf7',
              fontWeight: 700,
              fontSize: '1.1rem',
              textShadow: '0 2px 12px rgba(47,72,55,0.45)',
              marginBottom: '16px',
            }}
          >
            enjoy the sunset garden, bubba.
          </p>
          <button
            type="button"
            onClick={onRestart}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '12px 22px',
              borderRadius: '999px',
              background: 'rgba(252,247,238,0.9)',
              color: 'var(--forest)',
              fontWeight: 700,
            }}
          >
            <RotateCcw size={16} /> visit the garden again
          </button>
        </motion.div>
      )}
    </div>
  );
}
