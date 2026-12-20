import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

export default function SunsetFinaleScene({ onRestart }) {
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
            marginBottom: '18px',
            padding: '16px 20px',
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
            background: 'rgba(252, 247, 238, 0.93)',
            backdropFilter: 'blur(10px)',
            borderRadius: '26px',
            padding: '28px 24px',
            boxShadow: '0 18px 44px rgba(47, 72, 55, 0.2)',
            textAlign: 'left',
          }}
        >
          <p
            className="handwritten"
            style={{
              fontSize: '1.5rem',
              lineHeight: 1.4,
              color: 'var(--ink)',
              whiteSpace: 'pre-line',
            }}
          >
            {`heyyy bubba,

sooo, that's the end of your tiny adventure HAHAHA.

i hope you had fun exploring this little world. i wanted to make something you could actually play with, laugh at, and enjoy instead of just giving you another ordinary message.

even if this is just a little website, i hope it gave you a little reason to smile today.

don't forget to take care of yourself, okay?

and hey, you can always visit this little garden again whenever you want.

that's all, bub. ♡`}
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              justifyContent: 'center',
              marginTop: '24px',
            }}
          >
            <button type="button" className="story-btn" onClick={onRestart}>
              <RotateCcw size={17} />
              <span>visit the garden again</span>
            </button>
            <button
              type="button"
              className="story-btn secondary"
              onClick={() => setStaying(true)}
            >
              <span>stay a little longer</span>
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ padding: '20px' }}
        >
          <div style={{ fontSize: '3rem', marginBottom: '10px' }}>💐✨</div>
          <p
            style={{
              color: '#fcf7ee',
              fontWeight: 700,
              fontSize: '1.1rem',
              textShadow: '0 2px 10px rgba(0,0,0,0.35)',
              marginBottom: '20px',
            }}
          >
            enjoy the sunset garden, bubba.
          </p>
          <button type="button" className="story-btn" onClick={onRestart}>
            <RotateCcw size={17} />
            <span>visit the garden again</span>
          </button>
        </motion.div>
      )}
    </div>
  );
}
