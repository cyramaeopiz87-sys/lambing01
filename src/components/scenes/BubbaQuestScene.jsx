import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

const CLUES = [
  { id: 'pot', emoji: '🪴', label: 'empty pot', note: 'crumbs of... sunflower seeds?' },
  { id: 'bf', emoji: '🦋', label: 'nervous butterfly', note: 'flapping a little too fast...' },
  { id: 'bush', emoji: '🌿', label: 'wiggly bush', note: 'someone is definitely giggling in there.' },
];

const BOXES = [
  { id: 1, color: '#f6c2a8', title: 'tiny giggle', text: 'you are officially cute. no appeals.' },
  { id: 2, color: '#b9a9d1', title: 'pocket buddy', text: '🌱 a tiny sprout cheering you on!' },
  { id: 3, color: '#f9e6a2', title: 'special pass', text: '🎟️ 1x unlimited lambing voucher!' },
];

export default function BubbaQuestScene({ onPauseButterflies, onComplete }) {
  const [step, setStep] = useState('intro'); // intro | ch1 | ch2 | ch3 | done
  const [tokens, setTokens] = useState(0);

  // Challenge 1 state
  const [clueNote, setClueNote] = useState('');
  const [suspectReply, setSuspectReply] = useState('');
  const [ch1Solved, setCh1Solved] = useState(false);

  // Challenge 2 state
  const [caught, setCaught] = useState(0);
  const [targets, setTargets] = useState([
    { id: 1, x: 20, y: 25, emoji: '🌸' },
    { id: 2, x: 65, y: 40, emoji: '🌼' },
    { id: 3, x: 40, y: 65, emoji: '✨' },
  ]);

  // Challenge 3 state
  const [openedBoxes, setOpenedBoxes] = useState([]);

  useEffect(() => {
    onPauseButterflies(step === 'intro');
    return () => onPauseButterflies(false);
  }, [step, onPauseButterflies]);

  const handleSuspect = (who) => {
    if (who === 'bush') {
      setSuspectReply('AHA! it was the sneaky garden squirrel! token #1 earned!');
      if (!ch1Solved) {
        setCh1Solved(true);
        setTokens(1);
        soundEngine.playTokenCollect();
      }
    } else if (who === 'bf') {
      setSuspectReply('the butterfly says: "i am literally innocent, ma\'am." try again!');
    } else {
      setSuspectReply('the pot cannot walk, bubba HAHAHA. try again!');
    }
  };

  const handleCatch = (id) => {
    soundEngine.playSparkle();
    const nextCaught = caught + 1;
    setCaught(nextCaught);
    setTargets((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              x: 12 + Math.random() * 76,
              y: 15 + Math.random() * 70,
              emoji: ['🌸', '🌼', '🌷', '✨'][Math.floor(Math.random() * 4)],
            }
          : t
      )
    );
    if (nextCaught >= 6) {
      setTokens(2);
      soundEngine.playTokenCollect();
      setTimeout(() => setStep('ch3'), 650);
    }
  };

  const handleOpenBox = (id) => {
    if (openedBoxes.includes(id)) return;
    soundEngine.playBoxOpen();
    const next = [...openedBoxes, id];
    setOpenedBoxes(next);
    if (next.length === 3) {
      setTokens(3);
      soundEngine.playQuestComplete();
      setTimeout(() => setStep('done'), 1100);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{
        width: '100%',
        maxWidth: '580px',
        textAlign: 'center',
        background: 'rgba(252, 247, 238, 0.9)',
        backdropFilter: 'blur(10px)',
        borderRadius: '28px',
        padding: '28px 22px',
        boxShadow: '0 18px 44px rgba(47, 72, 55, 0.14)',
        border: '1.5px solid rgba(141, 169, 140, 0.4)',
      }}
    >
      {/* Token Counter */}
      <div
        style={{
          display: 'inline-flex',
          gap: '8px',
          marginBottom: '16px',
          padding: '6px 14px',
          borderRadius: '999px',
          background: 'rgba(249, 230, 162, 0.5)',
          fontWeight: 700,
          fontSize: '0.9rem',
          color: 'var(--forest)',
        }}
      >
        <span>happiness tokens:</span>
        {[1, 2, 3].map((i) => (
          <span key={i} style={{ opacity: tokens >= i ? 1 : 0.25 }}>
            🌟
          </span>
        ))}
      </div>

      {step === 'intro' && (
        <div>
          <div style={{ fontSize: '3.2rem', marginBottom: '8px' }}>🐿️📜</div>
          <h2 style={{ fontSize: '2.4rem', color: 'var(--forest)' }}>
            WAIT BUB.
          </h2>
          <p style={{ fontWeight: 700, marginBottom: '6px' }}>
            we have a tiny situation.
          </p>
          <p style={{ color: 'var(--ink-muted)', marginBottom: '18px' }}>
            you've been selected for a very important mission.
            <br />
            <strong>your mission: collect 3 happiness tokens.</strong>
          </p>
          <button
            type="button"
            className="story-btn"
            onClick={() => setStep('ch1')}
          >
            <span>accept mission</span>
            <ArrowRight size={18} />
          </button>
        </div>
      )}

      {step === 'ch1' && (
        <div>
          <h3 style={{ fontSize: '1.9rem', color: 'var(--forest)' }}>
            challenge 1: the silly detective
          </h3>
          <p style={{ color: 'var(--ink-muted)', marginBottom: '14px' }}>
            something suspicious happened in this garden... tap clues to inspect, then pick the culprit!
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '12px',
            }}
          >
            {CLUES.map((c) => (
              <button
                key={c.id}
                type="button"
                className="story-btn secondary"
                style={{ padding: '10px 14px', fontSize: '0.92rem' }}
                onClick={() => setClueNote(c.note)}
              >
                <span>{c.emoji}</span>
                <span>{c.label}</span>
              </button>
            ))}
          </div>

          {clueNote && (
            <p
              style={{
                fontSize: '0.92rem',
                fontStyle: 'italic',
                marginBottom: '14px',
                color: 'var(--forest)',
              }}
            >
              clue: {clueNote}
            </p>
          )}

          <p style={{ fontWeight: 700, marginBottom: '8px' }}>who did it?</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="story-btn secondary" style={{ padding: '8px 16px' }} onClick={() => handleSuspect('pot')}>
              the pot
            </button>
            <button type="button" className="story-btn secondary" style={{ padding: '8px 16px' }} onClick={() => handleSuspect('bf')}>
              the butterfly
            </button>
            <button type="button" className="story-btn" style={{ padding: '8px 16px' }} onClick={() => handleSuspect('bush')}>
              the wiggly bush
            </button>
          </div>

          {suspectReply && (
            <p style={{ marginTop: '14px', fontWeight: 700, color: 'var(--forest)' }}>
              {suspectReply}
            </p>
          )}

          {ch1Solved && (
            <button
              type="button"
              className="story-btn"
              style={{ marginTop: '16px' }}
              onClick={() => setStep('ch2')}
            >
              <span>next challenge</span>
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      )}

      {step === 'ch2' && (
        <div>
          <h3 style={{ fontSize: '1.9rem', color: 'var(--forest)' }}>
            challenge 2: the flower catcher
          </h3>
          <p style={{ color: 'var(--ink-muted)', marginBottom: '12px' }}>
            tap 6 floating flowers &amp; sparkles! ({caught} / 6)
          </p>
          <div
            style={{
              position: 'relative',
              height: '220px',
              borderRadius: '20px',
              background: 'linear-gradient(180deg, #eaf5ee 0%, #f9f3e3 100%)',
              border: '1.5px dashed var(--sage)',
              overflow: 'hidden',
            }}
          >
            {targets.map((t) => (
              <motion.button
                key={t.id}
                type="button"
                animate={{
                  left: `${t.x}%`,
                  top: `${t.y}%`,
                }}
                transition={{ type: 'spring', stiffness: 120 }}
                onClick={() => handleCatch(t.id)}
                style={{
                  position: 'absolute',
                  transform: 'translate(-50%, -50%)',
                  fontSize: '2rem',
                  background: 'transparent',
                  padding: '6px',
                }}
              >
                {t.emoji}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {step === 'ch3' && (
        <div>
          <h3 style={{ fontSize: '1.9rem', color: 'var(--forest)' }}>
            challenge 3: the mystery boxes
          </h3>
          <p style={{ color: 'var(--ink-muted)', marginBottom: '16px' }}>
            open all 3 floating boxes for your final token!
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '12px',
            }}
          >
            {BOXES.map((b) => {
              const isOpen = openedBoxes.includes(b.id);
              return (
                <motion.button
                  key={b.id}
                  type="button"
                  animate={{ y: isOpen ? 0 : [0, -6, 0] }}
                  transition={{ repeat: isOpen ? 0 : Infinity, duration: 2.4, delay: b.id * 0.3 }}
                  onClick={() => handleOpenBox(b.id)}
                  style={{
                    padding: '18px 12px',
                    borderRadius: '18px',
                    background: isOpen ? '#fffdf7' : b.color,
                    border: `2px solid ${b.color}`,
                    minHeight: '120px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    boxShadow: '0 8px 20px rgba(47,72,55,0.1)',
                  }}
                >
                  {!isOpen ? (
                    <span style={{ fontSize: '2rem' }}>🎁</span>
                  ) : (
                    <>
                      <strong style={{ fontSize: '0.95rem' }}>{b.title}</strong>
                      <span style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
                        {b.text}
                      </span>
                    </>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      )}

      {step === 'done' && (
        <div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
            style={{ fontSize: '2.4rem', marginBottom: '10px', display: 'inline-block' }}
          >
            🌟 🌟 🌟
          </motion.div>
          <h2 style={{ fontSize: '2.3rem', color: 'var(--forest)' }}>
            WAIT.
          </h2>
          <p style={{ fontWeight: 700, marginBottom: '8px' }}>
            you actually completed everything HAHAHA.
          </p>
          <p style={{ color: 'var(--ink-muted)', marginBottom: '20px' }}>
            okay... i think you earned your reward.
          </p>
          <button type="button" className="story-btn" onClick={onComplete}>
            <Sparkles size={18} />
            <span>enter the flower arch</span>
          </button>
        </div>
      )}
    </motion.div>
  );
}
