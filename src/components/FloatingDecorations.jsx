import React from 'react';

const PETALS = [
  { left: '8%', delay: '0s', duration: '11s', color: '#ffb3c6' },
  { left: '22%', delay: '3s', duration: '14s', color: '#cdb4db' },
  { left: '41%', delay: '1.5s', duration: '12s', color: '#ffd166' },
  { left: '63%', delay: '5s', duration: '13s', color: '#ffb3c6' },
  { left: '78%', delay: '2.5s', duration: '15s', color: '#bde0fe' },
  { left: '91%', delay: '6s', duration: '11s', color: '#ffcad4' },
];

export default function FloatingDecorations() {
  return (
    <div className="decor-layer" aria-hidden="true">
      <div className="sun-glow" />
      <div className="cloud cloud-1" />
      <div className="cloud cloud-2" />

      {PETALS.map((petal, idx) => (
        <div
          key={idx}
          className="petal"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            backgroundColor: petal.color,
          }}
        />
      ))}

      <div className="butterfly" style={{ top: '18%', left: '12%' }}>
        🦋
      </div>
      <div
        className="butterfly"
        style={{ top: '28%', right: '14%', animationDelay: '4s' }}
      >
        🦋
      </div>
    </div>
  );
}
