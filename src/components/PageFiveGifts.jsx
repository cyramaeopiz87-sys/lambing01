import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { GIFT_BOXES } from '../data/content';

export default function PageFiveGifts() {
  const [openedIds, setOpenedIds] = useState([]);

  const toggleGift = (id) => {
    if (!openedIds.includes(id)) {
      setOpenedIds((prev) => [...prev, id]);
    }
  };

  return (
    <section className="page-container">
      <div style={{ textAlign: 'center', marginBottom: '22px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '4px' }}>
          the little gift box
        </h2>
        <p style={{ color: 'var(--text-muted)' }}>
          tap each box to untie the ribbon and see what's inside
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '18px',
          width: '100%',
        }}
      >
        {GIFT_BOXES.map((gift) => {
          const isOpen = openedIds.includes(gift.id);
          return (
            <button
              key={gift.id}
              type="button"
              onClick={() => toggleGift(gift.id)}
              className="story-card"
              style={{
                minHeight: '190px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: '10px',
                background: isOpen ? 'var(--cream)' : gift.color,
                borderColor: gift.color,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {!isOpen ? (
                <>
                  {/* Ribbon cross */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      width: '16px',
                      background: gift.ribbon,
                      opacity: 0.75,
                    }}
                    aria-hidden="true"
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      height: '16px',
                      background: gift.ribbon,
                      opacity: 0.75,
                    }}
                    aria-hidden="true"
                  />
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      background: 'rgba(255,253,247,0.9)',
                      padding: '8px 16px',
                      borderRadius: '999px',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                    }}
                  >
                    🎀 {gift.label}
                  </div>
                </>
              ) : (
                <div style={{ animation: 'fadeInPage 0.35s ease-out' }}>
                  <div style={{ fontSize: '2.2rem', marginBottom: '6px' }}>
                    {gift.emoji}
                  </div>
                  <h3
                    style={{
                      fontSize: '1.45rem',
                      marginBottom: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                    }}
                  >
                    <Sparkles size={15} />
                    <span>{gift.title}</span>
                  </h3>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                    {gift.content}
                  </p>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
