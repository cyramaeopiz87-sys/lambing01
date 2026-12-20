import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

export default function VirtualBouquetScene({ onNext }) {
  const [grown, setGrown] = useState(false);
  const svgRef = useRef(null);

  const handleGrow = () => {
    if (grown) return;
    setGrown(true);
    soundEngine.playQuestComplete();

    const svg = svgRef.current;
    if (!svg) return;

    const stems = svg.querySelectorAll('.bq-stem');
    const leaves = svg.querySelectorAll('.bq-leaf');
    const blooms = svg.querySelectorAll('.bq-bloom');
    const ribbon = svg.querySelector('.bq-ribbon');

    const tl = gsap.timeline();
    tl.fromTo(
      stems,
      { scaleY: 0, transformOrigin: 'bottom center' },
      { scaleY: 1, duration: 0.9, stagger: 0.08, ease: 'power2.out' }
    )
      .fromTo(
        leaves,
        { scale: 0, opacity: 0, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.5, stagger: 0.07, ease: 'back.out(1.6)' },
        '-=0.4'
      )
      .fromTo(
        blooms,
        { scale: 0, opacity: 0, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'back.out(1.8)' },
        '-=0.2'
      )
      .fromTo(
        ribbon,
        { scaleX: 0, opacity: 0, transformOrigin: 'center center' },
        { scaleX: 1, opacity: 1, duration: 0.6, ease: 'power2.out' },
        '-=0.2'
      );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        textAlign: 'center',
        maxWidth: '540px',
        width: '100%',
      }}
    >
      {!grown ? (
        <div
          onClick={handleGrow}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleGrow()}
          style={{ cursor: 'pointer', padding: '30px' }}
        >
          <motion.div
            animate={{ y: [0, -10, 0], scale: [1, 1.08, 1] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            style={{
              fontSize: '3.2rem',
              filter: 'drop-shadow(0 0 18px rgba(249,230,162,0.95))',
              marginBottom: '16px',
            }}
          >
            🌱
          </motion.div>
          <p
            style={{
              fontWeight: 700,
              color: 'var(--forest)',
              background: 'rgba(252,247,238,0.85)',
              display: 'inline-block',
              padding: '8px 18px',
              borderRadius: '999px',
            }}
          >
            tap the glowing seed to grow your reward
          </p>
        </div>
      ) : (
        <div>
          <svg
            ref={svgRef}
            viewBox="0 0 260 260"
            width="240"
            height="240"
            style={{ margin: '0 auto 12px', display: 'block', overflow: 'visible' }}
          >
            {/* Stems */}
            <path className="bq-stem" d="M130 230 Q110 170 85 110" stroke="#5e7d61" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path className="bq-stem" d="M130 230 Q130 160 130 85" stroke="#5e7d61" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path className="bq-stem" d="M130 230 Q150 170 175 110" stroke="#5e7d61" strokeWidth="5" fill="none" strokeLinecap="round" />

            {/* Leaves */}
            <ellipse className="bq-leaf" cx="102" cy="175" rx="16" ry="7" transform="rotate(-30 102 175)" fill="#8da98c" />
            <ellipse className="bq-leaf" cx="158" cy="175" rx="16" ry="7" transform="rotate(30 158 175)" fill="#8da98c" />

            {/* Flower 1 (Peach) */}
            <g className="bq-bloom" transform="translate(85, 105)">
              {[0, 60, 120, 180, 240, 300].map((d) => (
                <ellipse key={d} cx="0" cy="-14" rx="8" ry="14" fill="#f6c2a8" transform={`rotate(${d})`} />
              ))}
              <circle cx="0" cy="0" r="8" fill="#f9e6a2" />
            </g>

            {/* Flower 2 (Center Yellow/Cream) */}
            <g className="bq-bloom" transform="translate(130, 80)">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
                <ellipse key={d} cx="0" cy="-16" rx="8" ry="15" fill="#f9e6a2" transform={`rotate(${d})`} />
              ))}
              <circle cx="0" cy="0" r="9" fill="#e59866" />
            </g>

            {/* Flower 3 (Lavender) */}
            <g className="bq-bloom" transform="translate(175, 105)">
              {[0, 60, 120, 180, 240, 300].map((d) => (
                <ellipse key={d} cx="0" cy="-14" rx="8" ry="14" fill="#b9a9d1" transform={`rotate(${d})`} />
              ))}
              <circle cx="0" cy="0" r="8" fill="#fcf7ee" />
            </g>

            {/* Ribbon */}
            <g className="bq-ribbon">
              <rect x="110" y="192" width="40" height="14" rx="7" fill="#d98d7a" />
              <circle cx="130" cy="199" r="6" fill="#f6c2a8" />
            </g>
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            style={{
              background: 'rgba(252,247,238,0.9)',
              padding: '20px',
              borderRadius: '22px',
              boxShadow: '0 12px 30px rgba(47,72,55,0.12)',
            }}
          >
            <p style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '6px' }}>
              okay, this one's the actual reward hehe.
            </p>
            <p style={{ color: 'var(--ink-muted)', marginBottom: '18px' }}>
              i'd give you these in person if i could, but for now, here's a little virtual bouquet. ♡
            </p>
            <button type="button" className="story-btn" onClick={onNext}>
              <span>watch the sunset</span>
              <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
