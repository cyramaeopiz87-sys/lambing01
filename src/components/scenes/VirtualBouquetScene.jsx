import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

function Rose({ x, y, scale = 1, rotate = 0, outer, mid, inner }) {
  return (
    <g className="bq-bloom" transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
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
    </g>
  );
}

function Tulip({ x, y, scale = 1, rotate = 0, color, highlight }) {
  return (
    <g className="bq-bloom" transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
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
    </g>
  );
}

function Daisy({ x, y, scale = 1, rotate = 0 }) {
  return (
    <g className="bq-bloom" transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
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
    </g>
  );
}

export default function VirtualBouquetScene({ onNext }) {
  const [grown, setGrown] = useState(false);
  const svgRef = useRef(null);

  const handleGrow = () => {
    if (grown) return;
    setGrown(true);
    soundEngine.playQuestComplete();

    requestAnimationFrame(() => {
      const svg = svgRef.current;
      if (!svg) return;

      const wrap = svg.querySelectorAll('.bq-wrap');
      const stems = svg.querySelectorAll('.bq-stem');
      const leaves = svg.querySelectorAll('.bq-leaf');
      const blooms = svg.querySelectorAll('.bq-bloom');
      const ribbon = svg.querySelector('.bq-ribbon');

      const tl = gsap.timeline();
      tl.fromTo(
        wrap,
        { opacity: 0, scale: 0.9, transformOrigin: 'center center' },
        { opacity: 1, scale: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' }
      )
        .fromTo(
          stems,
          { scaleY: 0, transformOrigin: 'bottom center' },
          { scaleY: 1, duration: 0.85, stagger: 0.06, ease: 'power2.out' },
          '-=0.35'
        )
        .fromTo(
          leaves,
          { scale: 0, opacity: 0, transformOrigin: 'center center' },
          { scale: 1, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'back.out(1.6)' },
          '-=0.45'
        )
        .fromTo(
          blooms,
          { scale: 0, opacity: 0, transformOrigin: 'center center' },
          { scale: 1, opacity: 1, duration: 0.65, stagger: 0.09, ease: 'back.out(1.7)' },
          '-=0.25'
        )
        .fromTo(
          ribbon,
          { scale: 0, opacity: 0, transformOrigin: 'center center' },
          { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.6)' },
          '-=0.2'
        );
    });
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
            viewBox="0 0 260 270"
            width="260"
            height="260"
            style={{ margin: '0 auto 10px', display: 'block', overflow: 'visible' }}
          >
            <defs>
              <linearGradient id="vbKraftBack" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f5e7ce" />
                <stop offset="100%" stopColor="#e5cda6" />
              </linearGradient>
              <linearGradient id="vbKraftLeft" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fffaf0" />
                <stop offset="100%" stopColor="#f0dec0" />
              </linearGradient>
              <linearGradient id="vbKraftRight" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fdf4e3" />
                <stop offset="100%" stopColor="#e7d1ad" />
              </linearGradient>
              <filter id="vbShadow" x="-15%" y="-10%" width="130%" height="130%">
                <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#3c342e" floodOpacity="0.14" />
              </filter>
            </defs>

            <g filter="url(#vbShadow)">
              {/* Back Kraft Wrapping Paper */}
              <path
                className="bq-wrap"
                d="M42 96 L130 30 L218 96 L150 238 L110 238 Z"
                fill="url(#vbKraftBack)"
                stroke="#d7bc93"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* Inner Soft Tissue Layer */}
              <path
                className="bq-wrap"
                d="M56 100 L130 46 L204 100 L146 234 L114 234 Z"
                fill="#fffbf2"
              />

              {/* Organized Stems */}
              <path className="bq-stem" d="M130 238 L130 72" stroke="#557d50" strokeWidth="4" strokeLinecap="round" />
              <path className="bq-stem" d="M130 238 L92 84" stroke="#628e57" strokeWidth="3.5" strokeLinecap="round" />
              <path className="bq-stem" d="M130 238 L168 84" stroke="#628e57" strokeWidth="3.5" strokeLinecap="round" />
              <path className="bq-stem" d="M130 238 L72 114" stroke="#6e9b62" strokeWidth="3.2" strokeLinecap="round" />
              <path className="bq-stem" d="M130 238 L188 114" stroke="#6e9b62" strokeWidth="3.2" strokeLinecap="round" />

              {/* Eucalyptus & Garden Greenery */}
              <path className="bq-leaf" d="M130 156 Q66 122 44 86 Q86 92 130 144" fill="#7aa86d" />
              <path className="bq-leaf" d="M130 156 Q194 122 216 86 Q174 92 130 144" fill="#6b995f" />
              <path className="bq-leaf" d="M130 144 Q94 82 86 42 Q116 68 130 132" fill="#88b67b" />
              <path className="bq-leaf" d="M130 144 Q166 82 174 42 Q144 68 130 132" fill="#77a56a" />
              <ellipse className="bq-leaf" cx="62" cy="74" rx="7.5" ry="4.5" fill="#9bc48e" transform="rotate(-30 62 74)" />
              <ellipse className="bq-leaf" cx="198" cy="74" rx="7.5" ry="4.5" fill="#9bc48e" transform="rotate(30 198 74)" />

              {/* Composed Flower Varieties */}
              <Tulip x={88} y={76} scale={0.96} rotate={-16} color="#f4adb6" highlight="#f9cad0" />
              <Tulip x={172} y={76} scale={0.96} rotate={16} color="#cbb7ea" highlight="#e2d6f6" />
              <Rose x={130} y={64} scale={1.15} outer="#f5b5bc" mid="#f9cdd2" inner="#fde4e7" />
              <Rose x={96} y={108} scale={0.98} rotate={-10} outer="#fde184" mid="#fef0b8" inner="#f5c75d" />
              <Rose x={164} y={108} scale={0.98} rotate={10} outer="#f7c59f" mid="#fbe0ca" inner="#f4a872" />
              <Daisy x={70} y={114} scale={0.92} rotate={-12} />
              <Daisy x={190} y={114} scale={0.92} rotate={12} />
              <Daisy x={130} y={104} scale={0.88} />

              {/* Baby's Breath Filler */}
              {[
                { x: 62, y: 90 },
                { x: 110, y: 46 },
                { x: 150, y: 46 },
                { x: 198, y: 90 },
                { x: 84, y: 128 },
                { x: 176, y: 128 },
              ].map((dot, idx) => (
                <circle key={idx} className="bq-bloom" cx={dot.x} cy={dot.y} r="3.2" fill="#fffdf7" />
              ))}

              {/* Front Layered Wrapping Paper Folds */}
              <path
                className="bq-wrap"
                d="M58 128 L130 158 L148 238 L112 238 Z"
                fill="url(#vbKraftLeft)"
                stroke="#d7bc93"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                className="bq-wrap"
                d="M202 128 L130 158 L112 238 L148 238 Z"
                fill="url(#vbKraftRight)"
                stroke="#d7bc93"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />

              {/* Ribbon Bow & Flowing Tails */}
              <g className="bq-ribbon">
                <path d="M125 188 Q112 212 102 226" stroke="#eba0a0" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M135 188 Q148 212 158 226" stroke="#eba0a0" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M108 186 Q130 194 152 186" stroke="#eba0a0" strokeWidth="7" strokeLinecap="round" />
                <ellipse cx="115" cy="185" rx="13" ry="7.5" fill="#f5b8b8" transform="rotate(-20 115 185)" />
                <ellipse cx="145" cy="185" rx="13" ry="7.5" fill="#f5b8b8" transform="rotate(20 145 185)" />
                <circle cx="130" cy="186" r="5.5" fill="#e6929a" />
              </g>
            </g>
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.7 }}
            style={{
              background: 'rgba(252, 247, 238, 0.92)',
              backdropFilter: 'blur(8px)',
              borderRadius: '22px',
              padding: '20px 24px',
              boxShadow: '0 14px 36px rgba(47, 72, 55, 0.14)',
            }}
          >
            <p style={{ fontWeight: 700, color: 'var(--forest)', marginBottom: '6px' }}>
              okay, this one&apos;s the actual reward hehe.
            </p>
            <p style={{ color: 'var(--ink-muted)', lineHeight: 1.5, marginBottom: '18px' }}>
              i&apos;d give you these in person if i could, but for now, here&apos;s a little virtual bouquet. ♡
            </p>

            <motion.button
              type="button"
              onClick={onNext}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #f9e6a2 0%, #f5c6aa 100%)',
                color: '#3a2c26',
                fontWeight: 700,
                fontSize: '0.98rem',
              }}
            >
              watch the sunset <ArrowRight size={17} />
            </motion.button>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
