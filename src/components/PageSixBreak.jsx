import React from 'react';
import { CloudSun } from 'lucide-react';
import { BREAK_CONTENT } from '../data/content';

export default function PageSixBreak() {
  return (
    <section
      className="page-container"
      style={{ justifyContent: 'center', minHeight: 'calc(100vh - 120px)' }}
    >
      <div
        className="story-card"
        style={{
          maxWidth: '580px',
          textAlign: 'center',
          padding: '32px 24px',
          background:
            'linear-gradient(180deg, var(--sky-soft) 0%, var(--cream) 65%, var(--green-soft) 100%)',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '8px',
            color: 'var(--text-muted)',
            fontWeight: 700,
            fontSize: '0.9rem',
          }}
        >
          <CloudSun size={18} />
          <span>window view</span>
        </div>

        <h2 style={{ fontSize: '2.5rem', marginBottom: '6px' }}>
          {BREAK_CONTENT.heading}
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '22px' }}>
          {BREAK_CONTENT.subtitle}
        </p>

        {/* Cozy window frame */}
        <div
          style={{
            position: 'relative',
            height: '190px',
            borderRadius: '22px',
            background: 'linear-gradient(180deg, #cde8ff 0%, #eaf5ff 60%, #c7ebd6 100%)',
            border: '6px solid #fffdf7',
            boxShadow: 'inset 0 4px 16px rgba(74, 63, 70, 0.08)',
            overflow: 'hidden',
            marginBottom: '22px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            paddingBottom: '16px',
          }}
          aria-hidden="true"
        >
          <div
            style={{
              position: 'absolute',
              top: '22px',
              right: '28px',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: '#ffd166',
              boxShadow: '0 0 24px rgba(255, 209, 102, 0.8)',
            }}
          />
          <div style={{ fontSize: '2rem', letterSpacing: '10px' }}>
            🌷 🌼 🏡 🪻 🌻
          </div>
        </div>

        <p
          style={{
            fontSize: '1.05rem',
            fontWeight: 600,
            color: 'var(--text)',
            background: 'rgba(255, 253, 247, 0.8)',
            padding: '12px 18px',
            borderRadius: '16px',
            display: 'inline-block',
          }}
        >
          {BREAK_CONTENT.affirmation}
        </p>
      </div>
    </section>
  );
}
