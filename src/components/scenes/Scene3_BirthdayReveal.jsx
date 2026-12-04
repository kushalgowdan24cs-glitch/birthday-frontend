import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { playSparkleSound } from '../../utils/soundEffects';
import { fireHeartConfetti, fireGoldenSparkles } from '../../utils/confetti';
import { BotanicalBloom } from '../BotanicalBloom';

export default function Scene3_BirthdayReveal({ onNext }) {
  useEffect(() => {
    // Grand celebration burst upon reveal
    playSparkleSound();
    fireHeartConfetti();
    const timer = setTimeout(() => {
      fireGoldenSparkles(0.5, 0.4);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const titleWords = ['HAPPY', 'BIRTHDAY'];
  const nameLetters = 'AMMUU'.split('');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8 }}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 20px',
        zIndex: 10
      }}
    >
      {/* Animated Light Rays Background Effect */}
      <div className="light-rays" />

      {/* Decorative Botanical Garland Top */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          marginBottom: 16,
          filter: 'drop-shadow(0 4px 14px rgba(232, 201, 141, 0.3))'
        }}
      >
        <BotanicalBloom variant="lotus" size={40} petalColor="#D9C9EB" innerPetalColor="#F3EBDD" centerColor="#E8C98D" leafColor="#A9BBA5" />
        <span style={{ color: '#E8C98D', fontSize: '1.2rem' }}>✦</span>
        <BotanicalBloom variant="rose" size={46} petalColor="#F3EBDD" innerPetalColor="#D9C9EB" centerColor="#E8C98D" leafColor="#A9BBA5" />
        <span style={{ color: '#E8C98D', fontSize: '1.2rem' }}>✦</span>
        <BotanicalBloom variant="orchid" size={40} petalColor="#A9BBA5" innerPetalColor="#F3EBDD" centerColor="#E8C98D" leafColor="#A9BBA5" />
      </motion.div>

      {/* "HAPPY BIRTHDAY" Banner */}
      <motion.div
        style={{
          display: 'flex',
          gap: 'clamp(10px, 3vw, 24px)',
          justifyContent: 'center',
          marginBottom: 8
        }}
      >
        {titleWords.map((word, wIdx) => (
          <motion.h2
            key={word}
            initial={{ y: 35, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              delay: 0.2 + wIdx * 0.18,
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="font-fairytale"
            style={{
              fontSize: 'clamp(1.6rem, 5vw, 3.2rem)',
              fontWeight: 700,
              letterSpacing: '0.16em',
              color: '#A9BBA5',
              textShadow: '0 2px 12px rgba(10, 20, 17, 0.45)'
            }}
          >
            {word}
          </motion.h2>
        ))}
      </motion.div>

      {/* Centerpiece: "AMMUU ❤️" with Staggered Letter Animations */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'nowrap',
          gap: 'clamp(2px, 1.2vw, 8px)',
          margin: '4px 0 24px'
        }}
      >
        {nameLetters.map((letter, idx) => (
          <motion.span
            key={idx}
            initial={{ scale: 0, y: 40, rotate: (idx % 2 === 0 ? -15 : 15) }}
            animate={{ scale: 1, y: 0, rotate: 0 }}
            transition={{
              delay: 0.5 + idx * 0.1,
              duration: 0.8,
              type: 'spring',
              stiffness: 220,
              damping: 14
            }}
            whileHover={{ scale: 1.22, rotate: 6, color: '#D9C9EB' }}
            className="font-fairytale text-glow-gold"
            style={{
              fontSize: 'clamp(3.6rem, 11.5vw, 7.6rem)',
              color: '#E8C98D',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-block',
              lineHeight: 1
            }}
          >
            {letter}
          </motion.span>
        ))}

        {/* Beating Soft Lavender & Champagne Heart Icon */}
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.25, 1] }}
          transition={{
            delay: 1.3,
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            marginLeft: 10,
            color: '#D9C9EB',
            filter: 'drop-shadow(0 0 16px rgba(217, 201, 235, 0.55))'
          }}
        >
          <Heart size={44} fill="#D9C9EB" color="#E8C98D" strokeWidth={1.5} />
        </motion.span>
      </div>

      {/* Emotional Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.9 }}
        className="font-fairytale"
        style={{
          fontSize: 'clamp(1.2rem, 2.8vw, 1.75rem)',
          fontStyle: 'italic',
          color: '#F3EBDD',
          maxWidth: 680,
          lineHeight: 1.5,
          margin: '0 auto 36px',
          textShadow: '0 2px 12px rgba(10, 20, 17, 0.5)'
        }}
      >
        "Today, the world celebrates someone who makes my world a little more beautiful."
      </motion.p>

      {/* Button to Next Scene */}
      <motion.button
        onClick={() => {
          playSparkleSound();
          onNext();
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="btn-magical box-glow-gold"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
      >
        <span>Let's Make Some Magic! ✨</span>
        <ArrowRight size={20} />
      </motion.button>
    </motion.div>
  );
}
