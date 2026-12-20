import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

export default function EnvelopeScene({ onNext }) {
  const [opened, setOpened] = useState(false);
  const flapRef = useRef(null);
  const letterRef = useRef(null);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    soundEngine.playEnvelopeOpen();

    const tl = gsap.timeline();
    tl.to(flapRef.current, {
      rotateX: 180,
      duration: 0.65,
      ease: 'power2.inOut',
    }).to(
      letterRef.current,
      {
        y: -115,
        opacity: 1,
        duration: 0.85,
        ease: 'back.out(1.4)',
      },
      '-=0.2'
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        maxWidth: '460px',
        width: '100%',
        paddingTop: opened ? '70px' : '10px',
        transition: 'padding-top 0.6s ease',
      }}
    >
      {!opened && (
        <p
          style={{
            marginBottom: '22px',
            color: 'var(--forest)',
            fontWeight: 700,
            fontSize: '1.05rem',
            background: 'rgba(252,247,238,0.8)',
            padding: '6px 16px',
            borderRadius: '999px',
          }}
        >
          you found a little letter! tap to open
        </p>
      )}

      {/* Physical Envelope */}
      <div
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleOpen()}
        aria-label="Open envelope"
        style={{
          position: 'relative',
          width: '300px',
          height: '190px',
          background: '#f3e5d0',
          borderRadius: '12px',
          boxShadow: '0 16px 36px rgba(47, 72, 55, 0.18)',
          cursor: opened ? 'default' : 'pointer',
          perspective: '800px',
        }}
      >
        {/* Letter inside */}
        <div
          ref={letterRef}
          style={{
            position: 'absolute',
            left: '16px',
            right: '16px',
            top: '16px',
            background: '#fffdf7',
            borderRadius: '10px',
            padding: '20px 18px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
            border: '1px solid rgba(141,169,140,0.35)',
            opacity: 0,
            zIndex: opened ? 5 : 2,
          }}
        >
          <p
            className="handwritten"
            style={{
              fontSize: '1.45rem',
              lineHeight: 1.35,
              color: 'var(--ink)',
            }}
          >
            dear bub,
            <br />
            <br />
            just wanted to give you a little something today. nothing big, just a
            tiny surprise because why not? hehe.
          </p>
        </div>

        {/* Envelope front pocket */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, #f6ead7 0%, #ead6b8 100%)',
            borderRadius: '12px',
            zIndex: 3,
            clipPath: 'polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)',
          }}
        />

        {/* Wax seal */}
        {!opened && (
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -40%)',
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: '#d98d7a',
              color: '#fffdf7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1rem',
              zIndex: 5,
              boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
            }}
          >
            ♡
          </div>
        )}

        {/* Top Flap */}
        <div
          ref={flapRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '105px',
            background: '#ebd8bc',
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            transformOrigin: 'top center',
            zIndex: opened ? 1 : 4,
            borderRadius: '12px 12px 0 0',
          }}
        />
      </div>

      {opened && (
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          type="button"
          className="story-btn"
          style={{ marginTop: '72px' }}
          onClick={onNext}
        >
          <span>step into the garden</span>
          <ArrowRight size={18} />
        </motion.button>
      )}
    </motion.div>
  );
}
