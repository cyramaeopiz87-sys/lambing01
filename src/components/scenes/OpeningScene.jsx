import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Sparkles } from 'lucide-react';

export default function OpeningScene({ onEnter }) {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 28, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 1.1 }
    )
      .fromTo(
        subRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.5'
      )
      .fromTo(
        btnRef.current,
        { opacity: 0, y: 16, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7 },
        '-=0.4'
      );
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        textAlign: 'center',
        maxWidth: '520px',
        padding: '20px',
      }}
    >
      <div
        style={{
          fontSize: '2.6rem',
          marginBottom: '10px',
          filter: 'drop-shadow(0 4px 10px rgba(47,72,55,0.12))',
        }}
        aria-hidden="true"
      >
        🌿🌷🌻
      </div>

      <h1
        ref={titleRef}
        style={{
          fontSize: 'clamp(3rem, 8vw, 4.4rem)',
          color: 'var(--forest)',
          lineHeight: 1.08,
          marginBottom: '12px',
          textShadow: '0 2px 18px rgba(252, 247, 238, 0.9)',
        }}
      >
        heyyy bubba ♡
      </h1>

      <p
        ref={subRef}
        style={{
          fontSize: '1.18rem',
          color: 'var(--ink-muted)',
          marginBottom: '30px',
          fontWeight: 600,
        }}
      >
        i made a little something for you hehe.
      </p>

      <button
        ref={btnRef}
        type="button"
        className="story-btn"
        onClick={onEnter}
      >
        <Sparkles size={18} />
        <span>come see!</span>
      </button>
    </div>
  );
}
