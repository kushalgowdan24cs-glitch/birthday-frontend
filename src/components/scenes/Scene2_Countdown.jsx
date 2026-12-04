import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playSparkleSound } from '../../utils/soundEffects';
import { fireGoldenSparkles } from '../../utils/confetti';

export default function Scene2_Countdown({ onNext }) {
  const [count, setCount] = useState(3);

  useEffect(() => {
    // Play sparkle sound on count 3
    playSparkleSound();
    fireGoldenSparkles(0.5, 0.5);

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev > 1) {
          playSparkleSound();
          fireGoldenSparkles(0.5, 0.5);
          return prev - 1;
        } else {
          clearInterval(timer);
          setTimeout(() => {
            onNext();
          }, 800);
          return 0;
        }
      });
    }, 1250);

    return () => clearInterval(timer);
  }, [onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.15 }}
      transition={{ duration: 0.6 }}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10
      }}
    >
      <div style={{ position: 'relative', width: 280, height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Pulsing Champagne & Lavender Aura Rings */}
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.65, 0.15, 0.65]
          }}
          transition={{
            duration: 1.25,
            repeat: Infinity,
            ease: 'easeOut'
          }}
          style={{
            position: 'absolute',
            width: 260,
            height: 260,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(232, 201, 141, 0.34) 0%, rgba(217, 201, 235, 0.16) 65%, transparent 100%)',
            filter: 'blur(12px)'
          }}
        />

        {/* Central Animated Countdown Number */}
        <AnimatePresence mode="wait">
          {count > 0 && (
            <motion.div
              key={count}
              initial={{ scale: 0.2, opacity: 0, rotate: -15, y: 30 }}
              animate={{ scale: 1, opacity: 1, rotate: 0, y: 0 }}
              exit={{ scale: 1.6, opacity: 0, filter: 'blur(8px)', rotate: 10 }}
              transition={{
                duration: 0.8,
                ease: [0.34, 1.56, 0.64, 1]
              }}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <span
                className="font-fairytale text-glow-gold"
                style={{
                  fontSize: 'clamp(6rem, 20vw, 11rem)',
                  fontWeight: 700,
                  color: '#E8C98D',
                  lineHeight: 1
                }}
              >
                {count}
              </span>

              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  fontSize: '1.25rem',
                  fontFamily: 'var(--font-fairytale)',
                  color: '#D9C9EB',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  marginTop: -6
                }}
              >
                {count === 3 ? 'Close your eyes' : count === 2 ? 'Take a breath' : 'Get ready...'}
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
