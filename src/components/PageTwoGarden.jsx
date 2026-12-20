import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { GARDEN_FLOWERS } from '../data/content';

const FLOWER_EMOJI = {
  tulip: '🌷',
  daisy: '🌼',
  sunflower: '🌻',
  lavender: '🪻',
};

export default function PageTwoGarden() {
  const [bloomedIds, setBloomedIds] = useState([]);
  const [selectedFlower, setSelectedFlower] = useState(null);

  const handlePick = (flower) => {
    if (!bloomedIds.includes(flower.id)) {
      setBloomedIds((prev) => [...prev, flower.id]);
    }
    setSelectedFlower(flower);
  };

  return (
    <section className="page-container">
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '4px' }}>
          the little garden
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
          tap a closed bud to make it bloom, bub
        </p>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            marginTop: '10px',
            padding: '6px 14px',
            borderRadius: '999px',
            background: 'var(--green-soft)',
            border: '1.5px solid var(--green)',
            fontSize: '0.9rem',
            fontWeight: 700,
          }}
        >
          <Sparkles size={15} />
          <span>
            discovered: {bloomedIds.length} / {GARDEN_FLOWERS.length}
          </span>
        </div>
      </div>

      {/* Selected flower message */}
      {selectedFlower && (
        <div
          key={selectedFlower.id}
          className="story-card"
          style={{
            marginBottom: '22px',
            maxWidth: '580px',
            textAlign: 'center',
            background: 'var(--butter-soft)',
            borderColor: 'var(--butter)',
            animation: 'fadeInPage 0.3s ease-out',
          }}
        >
          <div style={{ fontSize: '2rem', marginBottom: '4px' }}>
            {FLOWER_EMOJI[selectedFlower.type]}
          </div>
          <p
            style={{
              fontSize: '0.8rem',
              textTransform: 'lowercase',
              color: 'var(--text-muted)',
              fontWeight: 700,
              marginBottom: '4px',
            }}
          >
            {selectedFlower.name} • {selectedFlower.category}
          </p>
          <p style={{ fontSize: '1.15rem', fontWeight: 600 }}>
            "{selectedFlower.message}"
          </p>
        </div>
      )}

      {/* Garden Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))',
          gap: '16px',
          width: '100%',
        }}
      >
        {GARDEN_FLOWERS.map((flower) => {
          const isBloomed = bloomedIds.includes(flower.id);
          return (
            <button
              key={flower.id}
              type="button"
              onClick={() => handlePick(flower)}
              className="story-card"
              style={{
                padding: '20px 14px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                background: isBloomed
                  ? 'rgba(255, 253, 247, 0.98)'
                  : 'rgba(232, 247, 239, 0.78)',
                borderColor: isBloomed ? flower.color : 'var(--green)',
                transform: isBloomed ? 'translateY(-2px)' : 'none',
              }}
            >
              <div
                style={{
                  fontSize: isBloomed ? '2.8rem' : '2.2rem',
                  transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  transform: isBloomed ? 'scale(1.12)' : 'scale(0.92)',
                }}
              >
                {isBloomed ? FLOWER_EMOJI[flower.type] : '🌱'}
              </div>

              {/* Cute little pot */}
              <div
                style={{
                  width: '44px',
                  height: '22px',
                  background: flower.potColor,
                  borderRadius: '4px 4px 12px 12px',
                  borderTop: '4px solid rgba(0,0,0,0.08)',
                }}
              />

              <span
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: isBloomed ? 'var(--text)' : 'var(--text-muted)',
                }}
              >
                {isBloomed ? flower.name : 'tap to bloom'}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
