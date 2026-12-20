import React, { useState } from 'react';
import { Wand2 } from 'lucide-react';
import { HAPPINESS_MESSAGES } from '../data/content';

export default function PageFourMachine() {
  const [current, setCurrent] = useState(HAPPINESS_MESSAGES[0]);
  const [pressCount, setPressCount] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const handlePress = () => {
    const next =
      HAPPINESS_MESSAGES[Math.floor(Math.random() * HAPPINESS_MESSAGES.length)];
    setCurrent(next);
    setPressCount((c) => c + 1);
    setAnimKey((k) => k + 1);
  };

  return (
    <section
      className="page-container"
      style={{ justifyContent: 'center', minHeight: 'calc(100vh - 120px)' }}
    >
      <div
        className="story-card"
        style={{
          maxWidth: '520px',
          textAlign: 'center',
          padding: '34px 24px',
          background:
            'linear-gradient(180deg, rgba(255,253,247,0.96) 0%, rgba(243,234,248,0.85) 100%)',
        }}
      >
        <h2 style={{ fontSize: '2.5rem', marginBottom: '6px' }}>
          the happiness machine
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
          unlimited presses allowed, bubba
        </p>

        {/* Display window */}
        <div
          key={animKey}
          style={{
            minHeight: '120px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
            borderRadius: '20px',
            background: 'var(--cream)',
            border: '2px dashed var(--lavender)',
            marginBottom: '24px',
            animation: 'fadeInPage 0.3s ease-out',
          }}
        >
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              padding: '3px 10px',
              borderRadius: '999px',
              background: 'var(--butter-soft)',
              marginBottom: '8px',
            }}
          >
            {current.category}
          </span>
          <p style={{ fontSize: '1.2rem', fontWeight: 700 }}>
            "{current.text}"
          </p>
        </div>

        <button
          type="button"
          className="pill-btn"
          onClick={handlePress}
          style={{
            padding: '16px 34px',
            fontSize: '1.15rem',
            background: 'var(--pink)',
          }}
        >
          <Wand2 size={20} />
          <span>press me, bub</span>
        </button>

        {pressCount > 0 && (
          <p
            style={{
              marginTop: '14px',
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              fontWeight: 600,
            }}
          >
            pressed {pressCount} {pressCount === 1 ? 'time' : 'times'} ✨
          </p>
        )}
      </div>
    </section>
  );
}
