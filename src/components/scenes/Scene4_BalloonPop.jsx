import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Lock } from 'lucide-react';
import { playBalloonPopSound, playSparkleSound } from '../../utils/soundEffects';
import { fireHeartConfetti, fireGoldenSparkles } from '../../utils/confetti';

// Sophisticated satin palette: Soft Lavender, Sage Mist, Warm Ivory, and Champagne Gold
const INITIAL_BALLOONS = [
  {
    id: 1,
    color: 'radial-gradient(circle at 35% 30%, #EFE6FA, #D9C9EB 55%, #A38EC0 100%)', // Soft Lavender
    stringColor: '#E8C98D',
    heartFill: 'rgba(243, 235, 221, 0.78)',
    message: "You're Special ❤️",
    left: '12%',
    speed: 18,
    delay: 0,
    size: 92,
    sway: 15
  },
  {
    id: 2,
    color: 'radial-gradient(circle at 35% 30%, #FAF2DC, #E8C98D 55%, #B89352 100%)', // Champagne Gold
    stringColor: '#F3EBDD',
    heartFill: 'rgba(251, 247, 240, 0.8)',
    message: "Stay Happy Always!",
    left: '26%',
    speed: 16,
    delay: 0.4,
    size: 104,
    sway: -20
  },
  {
    id: 3,
    color: 'radial-gradient(circle at 35% 30%, #CBD9C8, #A9BBA5 55%, #758971 100%)', // Sage Mist
    stringColor: '#E8C98D',
    heartFill: 'rgba(243, 235, 221, 0.78)',
    message: "Keep Smiling!",
    left: '44%',
    speed: 20,
    delay: 0.8,
    size: 96,
    sway: 18
  },
  {
    id: 4,
    color: 'radial-gradient(circle at 35% 30%, #FBF7F0, #F3EBDD 55%, #C9BEA9 100%)', // Warm Ivory
    stringColor: '#D9C9EB',
    heartFill: 'rgba(196, 158, 90, 0.55)',
    message: "You Deserve All The Happiness!",
    left: '60%',
    speed: 17,
    delay: 1.2,
    size: 100,
    sway: -15
  },
  {
    id: 5,
    color: 'radial-gradient(circle at 35% 30%, #EFE6FA, #D9C9EB 55%, #9B86B8 100%)', // Soft Lavender
    stringColor: '#E8C98D',
    heartFill: 'rgba(243, 235, 221, 0.8)',
    message: "Best Friend Forever!",
    left: '74%',
    speed: 19,
    delay: 1.6,
    size: 108,
    sway: 22
  },
  {
    id: 6,
    color: 'radial-gradient(circle at 35% 30%, #CBD9C8, #A9BBA5 55%, #6D8269 100%)', // Sage Mist
    stringColor: '#F3EBDD',
    heartFill: 'rgba(243, 235, 221, 0.75)',
    message: "Pure Magic ✨",
    left: '18%',
    speed: 22,
    delay: 2.0,
    size: 88,
    sway: 12
  },
  {
    id: 7,
    color: 'radial-gradient(circle at 35% 30%, #FAF2DC, #E8C98D 55%, #BA9654 100%)', // Champagne Gold
    stringColor: '#D9C9EB',
    heartFill: 'rgba(251, 247, 240, 0.8)',
    message: "Brightest Star 🌟",
    left: '52%',
    speed: 21,
    delay: 2.4,
    size: 94,
    sway: -18
  },
  {
    id: 8,
    color: 'radial-gradient(circle at 35% 30%, #FBF7F0, #F3EBDD 55%, #C7BCA7 100%)', // Warm Ivory
    stringColor: '#E8C98D',
    heartFill: 'rgba(169, 187, 165, 0.7)',
    message: "Lots of Love 💛",
    left: '68%',
    speed: 18,
    delay: 2.8,
    size: 90,
    sway: 16
  }
];

export default function Scene4_BalloonPop({ onNext }) {
  const [balloons, setBalloons] = useState(INITIAL_BALLOONS);
  const [poppedMessages, setPoppedMessages] = useState([]);
  const [activeToast, setActiveToast] = useState(null);

  const requiredPops = 5;
  const canCutCake = poppedMessages.length >= requiredPops;

  const handlePop = (balloon, e) => {
    e.stopPropagation();

    playBalloonPopSound();
    playSparkleSound();

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    fireGoldenSparkles(x, y);

    setBalloons((prev) => prev.filter((b) => b.id !== balloon.id));

    if (!poppedMessages.includes(balloon.message)) {
      setPoppedMessages((prev) => [...prev, balloon.message]);
    }

    setActiveToast(balloon.message);
    setTimeout(() => {
      setActiveToast((curr) => (curr === balloon.message ? null : curr));
    }, 2800);

    if (poppedMessages.length >= 3) {
      fireHeartConfetti();
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        zIndex: 10
      }}
    >
      {/* Top Interactive Banner */}
      <div
        style={{
          position: 'absolute',
          top: 80,
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          width: '90%',
          maxWidth: 680,
          zIndex: 30,
          pointerEvents: 'none'
        }}
      >
        <span
          className="glass-pill"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '4px 16px',
            borderRadius: 999,
            fontSize: '0.9rem',
            color: '#E8C98D',
            fontWeight: 600,
            marginBottom: 10
          }}
        >
          <Sparkles size={16} /> Tap or click each balloon!
        </span>

        <h2
          className="font-fairytale text-glow-gold"
          style={{
            fontSize: 'clamp(1.8rem, 4.2vw, 2.8rem)',
            color: '#F3EBDD',
            fontWeight: 700,
            lineHeight: 1.2
          }}
        >
          Let's make a little birthday magic! Pop the balloons! 🎈
        </h2>

        {/* Surprise Counter */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            marginTop: 8,
            fontSize: '0.95rem',
            color: '#D9C9EB',
            fontWeight: 600
          }}
        >
          <span>Surprises found: {poppedMessages.length} / 5</span>
        </div>
      </div>

      {/* Pop-up Message Toast when a balloon is burst */}
      <AnimatePresence>
        {activeToast && (
          <motion.div
            initial={{ scale: 0.6, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: -20 }}
            style={{
              position: 'absolute',
              top: '40%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 40,
              padding: '16px 32px',
              borderRadius: 999,
              background: 'linear-gradient(135deg, rgba(29, 46, 41, 0.94), rgba(47, 72, 64, 0.94))',
              backdropFilter: 'blur(14px)',
              color: '#F3EBDD',
              fontSize: 'clamp(1.2rem, 3.5vw, 1.8rem)',
              fontFamily: 'var(--font-fairytale)',
              fontWeight: 700,
              boxShadow: '0 14px 36px rgba(10, 20, 17, 0.55), 0 0 24px rgba(232, 201, 141, 0.25)',
              border: '1.5px solid rgba(232, 201, 141, 0.75)',
              display: 'flex',
              alignItems: 'center',
              gap: 12
            }}
          >
            <span style={{ color: '#E8C98D' }}>✦</span>
            <span>{activeToast}</span>
            <span style={{ color: '#E8C98D' }}>✦</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating 3D Balloons Area */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        {balloons.map((balloon) => (
          <motion.div
            key={balloon.id}
            initial={{ y: '95vh' }}
            animate={{
              y: '-35vh',
              x: [0, balloon.sway, 0, -balloon.sway, 0],
              rotate: [0, 4, 0, -4, 0]
            }}
            transition={{
              y: {
                duration: balloon.speed,
                repeat: Infinity,
                ease: 'linear',
                delay: balloon.delay
              },
              x: {
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut'
              },
              rotate: {
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut'
              }
            }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            onClick={(e) => handlePop(balloon, e)}
            style={{
              position: 'absolute',
              left: balloon.left,
              top: 0,
              cursor: 'pointer',
              zIndex: 20
            }}
          >
            {/* Balloon Body */}
            <div
              style={{
                width: balloon.size,
                height: balloon.size * 1.25,
                borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
                background: balloon.color,
                boxShadow: '0 16px 32px rgba(10, 20, 17, 0.35), inset -8px -8px 16px rgba(26, 42, 37, 0.2), inset 8px 8px 16px rgba(251, 247, 240, 0.55)',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {/* Balloon Glare Highlight */}
              <div
                style={{
                  position: 'absolute',
                  top: '18%',
                  left: '22%',
                  width: '28%',
                  height: '35%',
                  borderRadius: '50%',
                  background: 'rgba(251, 247, 240, 0.55)',
                  transform: 'rotate(-35deg)',
                  filter: 'blur(1px)'
                }}
              />

              {/* Little Heart on Balloon */}
              <Heart size={20} fill={balloon.heartFill} color="transparent" />

              {/* Balloon Knot */}
              <div
                style={{
                  position: 'absolute',
                  bottom: -6,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 12,
                  height: 8,
                  borderRadius: '3px 3px 6px 6px',
                  background: balloon.stringColor
                }}
              />

              {/* Realistic Curving Balloon String */}
              <svg
                width="30"
                height="80"
                viewBox="0 0 30 80"
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  overflow: 'visible',
                  pointerEvents: 'none'
                }}
              >
                <path
                  d="M15,0 Q5,20 20,40 T15,80"
                  fill="none"
                  stroke={balloon.stringColor}
                  strokeWidth="1.6"
                  strokeOpacity="0.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Action Ribbon: Continue to Cake (Unlocked after 5 popped balloons) */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 35,
          textAlign: 'center',
          width: '90%',
          maxWidth: 420
        }}
      >
        <motion.button
          disabled={!canCutCake}
          onClick={() => {
            if (!canCutCake) return;
            playSparkleSound();
            onNext();
          }}
          className={canCutCake ? 'btn-magical box-glow-gold' : 'glass-pill'}
          whileHover={canCutCake ? { scale: 1.05 } : undefined}
          whileTap={canCutCake ? { scale: 0.96 } : undefined}
          style={
            canCutCake
              ? undefined
              : {
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  padding: '14px 28px',
                  borderRadius: 9999,
                  fontFamily: 'var(--font-fairytale)',
                  fontSize: '1.15rem',
                  fontWeight: 600,
                  color: '#A9BBA5',
                  border: '1px solid rgba(169, 187, 165, 0.32)',
                  cursor: 'not-allowed',
                  opacity: 0.78
                }
          }
        >
          {canCutCake ? (
            <span>Make a Wish & Cut the Cake 🎂</span>
          ) : (
            <>
              <Lock size={17} />
              <span>
                Pop {requiredPops - poppedMessages.length} more balloon
                {requiredPops - poppedMessages.length === 1 ? '' : 's'} to cut the cake 🎂
              </span>
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
