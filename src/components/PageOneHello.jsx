import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HELLO_CONTENT } from '../data/content';

export default function PageOneHello({ onStart }) {
  return (
    <section
      className="page-container"
      style={{ justifyContent: 'center', minHeight: 'calc(100vh - 110px)' }}
    >
      <div
        className="story-card"
        style={{
          maxWidth: '540px',
          textAlign: 'center',
          padding: '40px 28px',
          background:
            'linear-gradient(180deg, rgba(255,253,247,0.96) 0%, rgba(255,246,214,0.88) 100%)',
        }}
      >
        <div
          style={{
            fontSize: '3.2rem',
            marginBottom: '12px',
            display: 'flex',
            justifyContent: 'center',
            gap: '14px',
          }}
          aria-hidden="true"
        >
          <span style={{ animation: 'flutter 5s ease-in-out infinite' }}>🌷</span>
          <span style={{ animation: 'pulseSun 4s ease-in-out infinite' }}>🏡</span>
          <span style={{ animation: 'flutter 6s ease-in-out infinite 1s' }}>🌻</span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(2.6rem, 7vw, 3.6rem)',
            color: '#4a3f46',
            marginBottom: '12px',
            lineHeight: 1.1,
          }}
        >
          {HELLO_CONTENT.heading}
        </h1>

        <p
          style={{
            fontSize: '1.12rem',
            color: 'var(--text-muted)',
            marginBottom: '28px',
            maxWidth: '400px',
            marginInline: 'auto',
          }}
        >
          {HELLO_CONTENT.subtitle}
        </p>

        <button type="button" className="pill-btn butter" onClick={onStart}>
          <span>{HELLO_CONTENT.buttonText}</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
