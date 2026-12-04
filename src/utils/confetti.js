import confetti from 'canvas-confetti';

const BOTANICAL_COLORS = [
  '#E8C98D', // Champagne Gold
  '#D9C9EB', // Soft Lavender
  '#F3EBDD', // Warm Ivory
  '#A9BBA5', // Sage Mist
  '#F4E1B8'  // Pale Champagne
];

/**
 * Trigger magical celebration confetti bursts in Midnight Botanical tones
 */
export function fireHeartConfetti() {
  const count = 40;
  const defaults = {
    origin: { y: 0.7 },
    colors: BOTANICAL_COLORS
  };

  function fire(particleRatio, opts) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio)
    });
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
  });
  fire(0.2, {
    spread: 60,
  });
  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.15
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
}

export function fireGoldenSparkles(x = 0.5, y = 0.5) {
  confetti({
    particleCount: 45,
    angle: 90,
    spread: 70,
    origin: { x, y },
    colors: ['#E8C98D', '#F4E1B8', '#F3EBDD', '#D9C9EB', '#C49E5A'],
    shapes: ['circle', 'square'],
    scalar: 0.85,
    ticks: 200,
    gravity: 0.75,
  });
}

export function fireGrandFinaleBurst() {
  const end = Date.now() + 4000;

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: BOTANICAL_COLORS
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: BOTANICAL_COLORS
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}
