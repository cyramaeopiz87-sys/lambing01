import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const SKY_GRADIENTS = {
  opening: 'linear-gradient(180deg, #d7ecfa 0%, #f5f2e4 55%, #dfead9 100%)',
  envelope: 'linear-gradient(180deg, #d4e8f7 0%, #faf3e3 58%, #d7e6cf 100%)',
  garden: 'linear-gradient(180deg, #cce4f6 0%, #fcf6e5 55%, #cfe2c7 100%)',
  quest: 'linear-gradient(180deg, #d9d6ec 0%, #f5ece0 55%, #c7dbc2 100%)',
  bouquet: 'linear-gradient(180deg, #e7d8ea 0%, #fcedd9 58%, #cde0c6 100%)',
  sunset: 'linear-gradient(180deg, #5d4f73 0%, #d98d7a 42%, #f5c384 78%, #6d856b 100%)',
};

export default function WorldBackdrop({ scene, butterfliesPaused }) {
  const canvasRef = useRef(null);
  const worldRef = useRef(null);
  const butterfly1Ref = useRef(null);
  const butterfly2Ref = useRef(null);
  const bfTweensRef = useRef([]);

  // Subtle camera/parallax shift per scene
  useEffect(() => {
    if (!worldRef.current) return;
    const scaleMap = {
      opening: 1.0,
      envelope: 1.03,
      garden: 1.05,
      quest: 1.06,
      bouquet: 1.08,
      sunset: 1.0,
    };
    gsap.to(worldRef.current, {
      scale: scaleMap[scene] || 1,
      duration: 1.6,
      ease: 'power2.inOut',
    });
  }, [scene]);

  // Butterfly flight animations
  useEffect(() => {
    bfTweensRef.current.forEach((t) => t.kill());
    bfTweensRef.current = [];

    if (butterfly1Ref.current) {
      const t1 = gsap.to(butterfly1Ref.current, {
        x: '+=90',
        y: '-=35',
        rotation: 8,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      bfTweensRef.current.push(t1);
    }

    if (butterfly2Ref.current) {
      const t2 = gsap.to(butterfly2Ref.current, {
        x: '-=80',
        y: '+=28',
        rotation: -10,
        duration: 6.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      bfTweensRef.current.push(t2);
    }

    return () => {
      bfTweensRef.current.forEach((t) => t.kill());
    };
  }, []);

  // Pause/resume butterflies when Quest intro happens
  useEffect(() => {
    bfTweensRef.current.forEach((t) => {
      if (butterfliesPaused) t.pause();
      else t.resume();
    });
  }, [butterfliesPaused]);

  // Canvas particles: floating petals + fireflies
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const petals = Array.from({ length: 18 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: 0.25 + Math.random() * 0.45,
      vy: 0.35 + Math.random() * 0.55,
      size: 4 + Math.random() * 5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03,
      color: ['#f6c2a8', '#f9e6a2', '#b9a9d1', '#fcf7ee'][
        Math.floor(Math.random() * 4)
      ],
    }));

    const fireflies = Array.from({ length: 24 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: 1.5 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw floating petals
      petals.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spin;
        if (p.y > canvas.height + 20) {
          p.y = -15;
          p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width + 20) p.x = -15;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = scene === 'sunset' ? 0.5 : 0.72;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Draw fireflies (brighter in bouquet & sunset)
      const fireflyAlpha =
        scene === 'sunset' ? 0.85 : scene === 'bouquet' ? 0.45 : 0.15;
      fireflies.forEach((f) => {
        f.x += f.vx;
        f.y += f.vy;
        f.phase += 0.04;
        if (f.x < 0 || f.x > canvas.width) f.vx *= -1;
        if (f.y < 0 || f.y > canvas.height) f.vy *= -1;

        const glow = (Math.sin(f.phase) + 1) * 0.5;
        ctx.save();
        ctx.globalAlpha = fireflyAlpha * (0.3 + glow * 0.7);
        ctx.fillStyle = '#ffe599';
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#ffd166';
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [scene]);

  return (
    <div
      ref={worldRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        background: SKY_GRADIENTS[scene] || SKY_GRADIENTS.opening,
        transition: 'background 1.8s ease',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      {/* Sunlight glow */}
      <div
        style={{
          position: 'absolute',
          top: '-12%',
          right: '8%',
          width: '340px',
          height: '340px',
          borderRadius: '50%',
          background:
            scene === 'sunset'
              ? 'radial-gradient(circle, rgba(245,185,99,0.55) 0%, rgba(245,185,99,0) 70%)'
              : 'radial-gradient(circle, rgba(249,230,162,0.6) 0%, rgba(249,230,162,0) 70%)',
          transition: 'background 1.8s ease',
        }}
      />

      {/* Distant rolling hills */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '36vh',
        }}
      >
        <path
          fill={scene === 'sunset' ? '#4a5e4c' : '#b7cfb3'}
          style={{ transition: 'fill 1.8s ease' }}
          d="M0,192L80,181.3C160,171,320,149,480,160C640,171,800,213,960,213.3C1120,213,1280,171,1360,149.3L1440,128L1440,320L0,320Z"
        />
        <path
          fill={scene === 'sunset' ? '#364939' : '#8da98c'}
          style={{ transition: 'fill 1.8s ease' }}
          d="M0,256L96,240C192,224,384,192,576,197.3C768,203,960,245,1152,250.7C1344,256,1440,224,1440,224L1440,320L0,320Z"
        />
        <path
          fill={scene === 'sunset' ? '#243527' : '#5e7d61'}
          style={{ transition: 'fill 1.8s ease' }}
          d="M0,288L120,282.7C240,277,480,267,720,272C960,277,1200,299,1320,309.3L1440,320L1440,320L0,320Z"
        />
      </svg>

      {/* Butterflies */}
      <div
        ref={butterfly1Ref}
        style={{
          position: 'absolute',
          top: '22%',
          left: '14%',
          fontSize: '1.6rem',
          filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))',
        }}
      >
        🦋
      </div>
      <div
        ref={butterfly2Ref}
        style={{
          position: 'absolute',
          top: '30%',
          right: '16%',
          fontSize: '1.4rem',
          filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))',
        }}
      >
        🦋
      </div>

      {/* Canvas particle layer */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
        }}
      />
    </div>
  );
}
