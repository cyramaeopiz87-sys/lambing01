import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

const FLOWERS = [
  {
    id: 1,
    petalColor: '#f6c2a8',
    centerColor: '#f9e6a2',
    message: "this one's for you, bub.",
  },
  {
    id: 2,
    petalColor: '#b9a9d1',
    centerColor: '#fcf7ee',
    message: 'hope this makes your day a little nicer.',
  },
  {
    id: 3,
    petalColor: '#f9e6a2',
    centerColor: '#e59866',
    message: 'a tiny flower break hehe.',
  },
  {
    id: 4,
    petalColor: '#f4a9b8',
    centerColor: '#f9e6a2',
    message: 'you deserve little happy things too.',
  },
];

export default function BloomingGardenScene({ onNext }) {
  const [bloomed, setBloomed] = useState([]);
  const flowerRefs = useRef({});

  const handleBloom = (id) => {
    if (bloomed.includes(id)) return;
    setBloomed((prev) => [...prev, id]);
    soundEngine.playBloom();

    const el = flowerRefs.current[id];
    if (el) {
      const petals = el.querySelectorAll('.svg-petal');
      gsap.fromTo(
        petals,
        { scale: 0.2, opacity: 0.4, transformOrigin: '50% 50%' },
        {
          scale: 1,
          opacity: 1,
          duration: 0.75,
          stagger: 0.06,
          ease: 'back.out(1.7)',
        }
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      style={{
        width: '100%',
        maxWidth: '760px',
        textAlign: 'center',
      }}
    >
      <h2
        style={{
          fontSize: 'clamp(2.2rem, 5vw, 3rem)',
          color: 'var(--forest)',
          marginBottom: '6px',
        }}
      >
        tap the buds to wake the garden
      </h2>
      <p style={{ color: 'var(--ink-muted)', marginBottom: '28px' }}>
        {bloomed.length} of {FLOWERS.length} bloomed
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '22px',
          alignItems: 'end',
          marginBottom: '32px',
        }}
      >
        {FLOWERS.map((f) => {
          const isOpen = bloomed.includes(f.id);
          return (
            <div
              key={f.id}
              onClick={() => handleBloom(f.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleBloom(f.id)}
              style={{
                cursor: isOpen ? 'default' : 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                minHeight: '210px',
                justifyContent: 'flex-end',
              }}
            >
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  style={{
                    background: 'rgba(252, 247, 238, 0.94)',
                    padding: '10px 14px',
                    borderRadius: '16px',
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    color: 'var(--forest)',
                    boxShadow: '0 6px 18px rgba(47,72,55,0.1)',
                    marginBottom: '10px',
                  }}
                >
                  "{f.message}"
                </motion.div>
              )}

              <svg
                ref={(el) => (flowerRefs.current[f.id] = el)}
                width="100"
                height="120"
                viewBox="0 0 100 120"
                style={{ overflow: 'visible' }}
              >
                {/* Stem & Leaves */}
                <path
                  d="M50 115 Q48 80 50 48"
                  stroke="#5e7d61"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                />
                <ellipse
                  cx="38"
                  cy="88"
                  rx="12"
                  ry="6"
                  transform="rotate(-25 38 88)"
                  fill="#8da98c"
                />
                <ellipse
                  cx="62"
                  cy="78"
                  rx="12"
                  ry="6"
                  transform="rotate(25 62 78)"
                  fill="#8da98c"
                />

                {/* Closed Bud vs Bloomed Petals */}
                {!isOpen ? (
                  <ellipse cx="50" cy="42" rx="9" ry="14" fill={f.petalColor} />
                ) : (
                  <g>
                    {[0, 60, 120, 180, 240, 300].map((deg) => (
                      <ellipse
                        key={deg}
                        className="svg-petal"
                        cx="50"
                        cy="26"
                        rx="10"
                        ry="17"
                        fill={f.petalColor}
                        transform={`rotate(${deg} 50 44)`}
                      />
                    ))}
                    <circle cx="50" cy="44" r="10" fill={f.centerColor} />
                  </g>
                )}
              </svg>
            </div>
          );
        })}
      </div>

      {bloomed.length >= 2 && (
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          type="button"
          className="story-btn"
          onClick={onNext}
        >
          <span>keep walking</span>
          <ArrowRight size={18} />
        </motion.button>
      )}
    </motion.div>
  );
}
