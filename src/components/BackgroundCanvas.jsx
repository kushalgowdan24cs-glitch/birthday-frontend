import React, { useEffect, useRef } from 'react';

/**
 * 60FPS Hardware-Accelerated Canvas Particle System
 * Midnight Botanical + Champagne Gold + Soft Lavender Palette:
 * - Floating botanical petals (Ivory, Soft Lavender, Sage Mist, Champagne)
 * - Luminous glowing fireflies with breathing pulse
 * - Interactive champagne/lavender sparkle trails following mouse/touch
 * - Smooth transition to twinkling starry botanical night sky when in Scene 8
 */
export default function BackgroundCanvas({ isNightMode = false }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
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

    // Track mouse / touch for interactive breeze and sparkle trail
    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
      addSparkle(e.clientX, e.clientY);
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        mouseRef.current.x = e.touches[0].clientX;
        mouseRef.current.y = e.touches[0].clientY;
        mouseRef.current.active = true;
        addSparkle(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // Botanical Petals Array (Ivory, Soft Lavender, Sage Mist, Champagne Gold)
    const petalColors = [
      { r: 243, g: 235, b: 221, a: 0.65 }, // Warm Ivory
      { r: 217, g: 201, b: 235, a: 0.60 }, // Soft Lavender
      { r: 169, g: 187, b: 165, a: 0.65 }, // Sage Mist
      { r: 232, g: 201, b: 141, a: 0.55 }, // Champagne Gold
      { r: 235, g: 228, b: 215, a: 0.60 }, // Cream Petal
    ];

    const petalCount = Math.min(width < 768 ? 32 : 55, 65);
    const petals = [];

    for (let i = 0; i < petalCount; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 8 + 7,
        vx: (Math.random() - 0.2) * 0.8 + 0.3,
        vy: Math.random() * 0.85 + 0.55,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.03,
        flip: Math.random() * Math.PI,
        flipSpeed: Math.random() * 0.02 + 0.01,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.02 + 0.015,
        color: petalColors[Math.floor(Math.random() * petalColors.length)]
      });
    }

    // Glowing Fireflies (Champagne Gold & Soft Lavender)
    const fireflyCount = Math.min(width < 768 ? 22 : 40, 48);
    const fireflies = [];
    for (let i = 0; i < fireflyCount; i++) {
      fireflies.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.2 + 1.2,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.04 + 0.02,
        tone: Math.random() > 0.35 ? 'gold' : 'lavender'
      });
    }

    // Sparkle Trail Particles
    const sparkles = [];
    function addSparkle(x, y) {
      if (sparkles.length > 40) return;
      sparkles.push({
        x: x + (Math.random() - 0.5) * 20,
        y: y + (Math.random() - 0.5) * 20,
        size: Math.random() * 3.5 + 2,
        vx: (Math.random() - 0.5) * 1.4,
        vy: (Math.random() - 0.5) * 1.4 - 0.4,
        opacity: 1,
        color: Math.random() > 0.4 ? '#E8C98D' : '#D9C9EB'
      });
    }

    // Stars for Night Sky (Scene 8)
    const starCount = 120;
    const stars = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.72,
        size: Math.random() * 1.8 + 0.5,
        opacity: Math.random() * 0.65 + 0.25,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        phase: Math.random() * Math.PI * 2,
        isGold: Math.random() > 0.65
      });
    }

    // Shooting stars
    const shootingStars = [];
    let nextShootingStar = Date.now() + 2000;

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (isNightMode) {
        // Deep Midnight Botanical Night Sky Gradient
        const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
        skyGrad.addColorStop(0, '#13201C');
        skyGrad.addColorStop(0.55, '#1D302A');
        skyGrad.addColorStop(1, '#263B35');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, width, height);

        // Twinkling Stars (Warm Ivory & Champagne Gold)
        stars.forEach((s) => {
          s.phase += s.twinkleSpeed;
          const currentAlpha = Math.max(0.12, s.opacity + Math.sin(s.phase) * 0.3);
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fillStyle = s.isGold
            ? `rgba(232, 201, 141, ${currentAlpha})`
            : `rgba(243, 235, 221, ${currentAlpha})`;
          ctx.shadowBlur = 6;
          ctx.shadowColor = s.isGold ? '#E8C98D' : '#F3EBDD';
          ctx.fill();
          ctx.shadowBlur = 0;
        });

        // Shooting Stars
        if (Date.now() > nextShootingStar) {
          shootingStars.push({
            x: Math.random() * width * 0.8,
            y: Math.random() * height * 0.4,
            length: Math.random() * 80 + 60,
            speed: Math.random() * 7 + 8,
            opacity: 1
          });
          nextShootingStar = Date.now() + Math.random() * 4000 + 3000;
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const ss = shootingStars[i];
          ss.x += ss.speed;
          ss.y += ss.speed * 0.6;
          ss.opacity -= 0.02;

          if (ss.opacity <= 0) {
            shootingStars.splice(i, 1);
            continue;
          }

          const grad = ctx.createLinearGradient(
            ss.x,
            ss.y,
            ss.x - ss.length,
            ss.y - ss.length * 0.6
          );
          grad.addColorStop(0, `rgba(232, 201, 141, ${ss.opacity})`);
          grad.addColorStop(1, 'rgba(232, 201, 141, 0)');

          ctx.beginPath();
          ctx.moveTo(ss.x, ss.y);
          ctx.lineTo(ss.x - ss.length, ss.y - ss.length * 0.6);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      // Render Petals (both day and night for dreamy botanical continuity)
      petals.forEach((p) => {
        p.swayPhase += p.swaySpeed;
        p.flip += p.flipSpeed;
        p.rot += p.rotSpeed;

        // Natural sway physics
        const swayOffset = Math.sin(p.swayPhase) * 1.5;
        p.x += p.vx + swayOffset * 0.4;
        p.y += p.vy;

        // Mouse interaction: push petals gently away
        if (mouseRef.current.active) {
          const dx = p.x - mouseRef.current.x;
          const dy = p.y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130 && dist > 0) {
            const force = (130 - dist) / 130;
            p.x += (dx / dist) * force * 3;
            p.y += (dy / dist) * force * 3;
          }
        }

        // Loop around edges
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        // Draw individual organic petal
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.cos(p.flip)); // 3D flipping illusion

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-p.size * 0.8, -p.size * 0.6, -p.size, p.size * 0.8, 0, p.size * 1.2);
        ctx.bezierCurveTo(p.size, p.size * 0.8, p.size * 0.8, -p.size * 0.6, 0, 0);

        const { r, g, b, a } = p.color;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${isNightMode ? a * 0.42 : a})`;
        ctx.fill();

        // Subtle center vein
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, p.size * 0.9);
        ctx.strokeStyle = `rgba(243, 235, 221, ${isNightMode ? 0.16 : 0.3})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        ctx.restore();
      });

      // Render Fireflies (Warm Champagne Gold & Soft Lavender luminous spheres)
      fireflies.forEach((f) => {
        f.pulse += f.pulseSpeed;
        f.x += f.vx + Math.sin(f.pulse) * 0.3;
        f.y += f.vy + Math.cos(f.pulse) * 0.3;

        if (f.x < -10) f.x = width + 10;
        if (f.x > width + 10) f.x = -10;
        if (f.y < -10) f.y = height + 10;
        if (f.y > height + 10) f.y = -10;

        const currentAlpha = 0.35 + Math.sin(f.pulse) * 0.3;
        const glowRad = f.radius * (isNightMode ? 5.5 : 4.2);

        const radGrad = ctx.createRadialGradient(
          f.x,
          f.y,
          0,
          f.x,
          f.y,
          glowRad
        );
        radGrad.addColorStop(
          0,
          f.tone === 'gold'
            ? `rgba(232, 201, 141, ${currentAlpha})`
            : `rgba(217, 201, 235, ${currentAlpha * 0.85})`
        );
        radGrad.addColorStop(1, 'rgba(232, 201, 141, 0)');

        ctx.beginPath();
        ctx.arc(f.x, f.y, glowRad, 0, Math.PI * 2);
        ctx.fillStyle = radGrad;
        ctx.fill();

        // Bright ivory-gold nucleus
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 235, 221, ${Math.min(1, currentAlpha * 1.5)})`;
        ctx.fill();
      });

      // Render Sparkles from trail
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.opacity -= 0.035;

        if (s.opacity <= 0) {
          sparkles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.opacity;

        ctx.beginPath();
        const r1 = s.size;
        const r2 = s.size * 0.3;
        for (let j = 0; j < 8; j++) {
          const r = j % 2 === 0 ? r1 : r2;
          const a = (j * Math.PI) / 4;
          const px = Math.cos(a) * r;
          const py = Math.sin(a) * r;
          if (j === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isNightMode]);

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
        zIndex: 1,
        transition: 'opacity 1s ease'
      }}
    />
  );
}
