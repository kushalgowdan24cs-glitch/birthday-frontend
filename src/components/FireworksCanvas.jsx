import React, { useEffect, useRef } from 'react';

/**
 * High-performance Canvas Fireworks & Celebration Engine
 * Uses Midnight Botanical Celebration tones:
 * Champagne Gold, Soft Lavender, Warm Ivory, Sage Mist.
 * (Silent visual animation)
 */
export default function FireworksCanvas({ active = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const fireworks = [];
    const particles = [];

    const fireworkColors = [
      '#E8C98D', // Champagne Gold
      '#F4E1B8', // Pale Champagne
      '#D9C9EB', // Soft Lavender
      '#F3EBDD', // Warm Ivory
      '#A9BBA5', // Sage Mist
      '#C49E5A', // Antique Gold
    ];

    function createFirework(targetX, targetY) {
      const startX = width * 0.2 + Math.random() * (width * 0.6);
      const startY = height;
      const angle = Math.atan2(targetY - startY, targetX - startX);
      const distance = Math.hypot(targetX - startX, targetY - startY);
      const speed = Math.max(9, distance / 35);

      fireworks.push({
        x: startX,
        y: startY,
        startX,
        startY,
        targetX,
        targetY,
        distance,
        traveled: 0,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: fireworkColors[Math.floor(Math.random() * fireworkColors.length)],
        trail: []
      });
    }

    function createExplosion(x, y, color) {
      const count = 55 + Math.floor(Math.random() * 25);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 1.5;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          alpha: 1,
          decay: Math.random() * 0.015 + 0.012,
          size: Math.random() * 2.5 + 1.2
        });
      }
    }

    let lastLaunch = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Auto-launch rockets periodically
      const now = Date.now();
      if (now - lastLaunch > 750) {
        lastLaunch = now;
        const tx = width * 0.15 + Math.random() * (width * 0.7);
        const ty = height * 0.12 + Math.random() * (height * 0.38);
        createFirework(tx, ty);
      }

      // Update & Draw Rockets
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const fw = fireworks[i];
        fw.trail.push({ x: fw.x, y: fw.y });
        if (fw.trail.length > 5) fw.trail.shift();

        fw.x += fw.vx;
        fw.y += fw.vy;
        fw.traveled += Math.hypot(fw.vx, fw.vy);

        // Rocket Trail
        ctx.beginPath();
        ctx.moveTo(fw.trail[0].x, fw.trail[0].y);
        for (let t = 1; t < fw.trail.length; t++) {
          ctx.lineTo(fw.trail[t].x, fw.trail[t].y);
        }
        ctx.strokeStyle = fw.color;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        if (fw.traveled >= fw.distance || fw.vy >= 0) {
          createExplosion(fw.targetX, fw.targetY, fw.color);
          fireworks.splice(i, 1);
        }
      }

      // Update & Draw Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.vy += 0.08;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 5
      }}
    />
  );
}
