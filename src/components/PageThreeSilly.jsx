import React, { useState } from 'react';
import { Bell, Search, Sparkles } from 'lucide-react';
import { SILLY_CONTENT } from '../data/content';

export default function PageThreeSilly() {
  const [questionReply, setQuestionReply] = useState(null);
  const [treatStatus, setTreatStatus] = useState(null);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [popupMsg, setPopupMsg] = useState(null);

  const handleNoClick = () => {
    setTreatStatus('no');
    const randomX = Math.round((Math.random() - 0.5) * 90);
    const randomY = Math.round((Math.random() - 0.5) * 30);
    setNoOffset({ x: randomX, y: randomY });
  };

  const triggerPopup = () => {
    const list = SILLY_CONTENT.popups;
    const next = list[Math.floor(Math.random() * list.length)];
    setPopupMsg(next);
  };

  return (
    <section className="page-container" style={{ gap: '18px' }}>
      <div style={{ textAlign: 'center', marginBottom: '4px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '4px' }}>
          the silly corner
        </h2>
        <p style={{ color: 'var(--text-muted)' }}>
          official bubba nonsense &amp; playful teasing
        </p>
      </div>

      {/* 1. Funny Question */}
      <div className="story-card" style={{ maxWidth: '580px' }}>
        <p style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '14px' }}>
          {SILLY_CONTENT.question.prompt}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {SILLY_CONTENT.question.options.map((opt) => (
            <button
              key={opt}
              type="button"
              className="pill-btn lavender"
              style={{ padding: '10px 20px', fontSize: '0.95rem' }}
              onClick={() =>
                setQuestionReply(SILLY_CONTENT.question.responses[opt])
              }
            >
              {opt}
            </button>
          ))}
        </div>
        {questionReply && (
          <p
            style={{
              marginTop: '14px',
              padding: '10px 14px',
              borderRadius: '14px',
              background: 'var(--lavender-soft)',
              fontWeight: 600,
              animation: 'fadeInPage 0.25s ease-out',
            }}
          >
            {questionReply}
          </p>
        )}
      </div>

      {/* 2. THE BUBBA INVESTIGATION */}
      <div
        className="story-card"
        style={{
          maxWidth: '580px',
          background: 'var(--butter-soft)',
          borderColor: 'var(--butter)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '8px',
          }}
        >
          <Search size={18} />
          <h3 style={{ fontSize: '1.6rem', letterSpacing: '0.03em' }}>
            {SILLY_CONTENT.investigation.title}
          </h3>
        </div>
        <p style={{ marginBottom: '4px' }}>
          <strong>finding:</strong> {SILLY_CONTENT.investigation.finding}
        </p>
        <p style={{ marginBottom: '4px' }}>
          <strong>status:</strong> {SILLY_CONTENT.investigation.status}
        </p>
        <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
          note: {SILLY_CONTENT.investigation.extraNote}
        </p>
      </div>

      {/* 3. Playful YES/NO */}
      <div className="story-card" style={{ maxWidth: '580px' }}>
        <p style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '14px' }}>
          {SILLY_CONTENT.treatQuestion.prompt}
        </p>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            className="pill-btn green"
            style={{ padding: '10px 24px' }}
            onClick={() => {
              setTreatStatus('yes');
              setNoOffset({ x: 0, y: 0 });
            }}
          >
            YES
          </button>
          <button
            type="button"
            className="pill-btn"
            style={{
              padding: '10px 24px',
              background: '#f1e8ec',
              boxShadow: 'none',
              transform: `translate(${noOffset.x}px, ${noOffset.y}px)`,
            }}
            onClick={handleNoClick}
          >
            NO
          </button>
        </div>
        {treatStatus === 'yes' && (
          <p
            style={{
              marginTop: '14px',
              padding: '10px 14px',
              borderRadius: '14px',
              background: 'var(--green-soft)',
              fontWeight: 600,
            }}
          >
            {SILLY_CONTENT.treatQuestion.yesMessage}
          </p>
        )}
        {treatStatus === 'no' && (
          <p
            style={{
              marginTop: '14px',
              padding: '10px 14px',
              borderRadius: '14px',
              background: 'var(--pink-soft)',
              fontWeight: 600,
            }}
          >
            {SILLY_CONTENT.treatQuestion.noMessage}
          </p>
        )}
      </div>

      {/* 4. Unexpected Pop-up */}
      <div style={{ textAlign: 'center', marginTop: '4px' }}>
        <button
          type="button"
          className="pill-btn"
          onClick={triggerPopup}
          style={{ fontSize: '0.95rem' }}
        >
          <Bell size={16} />
          <span>tap for a random notification</span>
        </button>

        {popupMsg && (
          <div
            key={popupMsg}
            className="story-card"
            style={{
              marginTop: '14px',
              maxWidth: '420px',
              padding: '14px 18px',
              background: 'var(--sky-soft)',
              borderColor: 'var(--sky)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              animation: 'fadeInPage 0.25s ease-out',
            }}
          >
            <Sparkles size={16} />
            <span style={{ fontWeight: 700 }}>{popupMsg}</span>
          </div>
        )}
      </div>
    </section>
  );
}
