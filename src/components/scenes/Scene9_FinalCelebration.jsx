import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Heart } from 'lucide-react';
import { playSparkleSound } from '../../utils/soundEffects';
import { fireGrandFinaleBurst, fireHeartConfetti } from '../../utils/confetti';
import FireworksCanvas from '../FireworksCanvas';
import { BotanicalBloom } from '../BotanicalBloom';

export default function Scene9_FinalCelebration({ onRestart }) {
  useEffect(() => {
    fireGrandFinaleBurst();
    const timer = setInterval(() => {
      fireHeartConfetti();
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 24px',
        zIndex: 10,
        overflow: 'hidden'
      }}
    >
      {/* Real-time Hardware Accelerated Fireworks Canvas (Silent Midnight Botanical Palette) */}
      <FireworksCanvas active={true} />

      {/* Ambient Golden Light Aura */}
      <div className="light-rays" />

      {/* Botanical Celebration Garland */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          marginBottom: 18,
          filter: 'drop-shadow(0 6px 18px rgba(232, 201, 141, 0.35))',
          position: 'relative',
          zIndex: 12
        }}
      >
        <BotanicalBloom variant="orchid" size={40} petalColor="#D9C9EB" innerPetalColor="#F3EBDD" centerColor="#E8C98D" leafColor="#A9BBA5" />
        <span style={{ color: '#E8C98D', fontSize: '1.3rem' }}>✦</span>
        <BotanicalBloom variant="lotus" size={48} petalColor="#F3EBDD" innerPetalColor="#E8C98D" centerColor="#D9C9EB" leafColor="#A9BBA5" />
        <span style={{ color: '#E8C98D', fontSize: '1.3rem' }}>✦</span>
        <BotanicalBloom variant="rose" size={40} petalColor="#A9BBA5" innerPetalColor="#F3EBDD" centerColor="#E8C98D" leafColor="#A9BBA5" />
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8, type: 'spring' }}
        className="font-fairytale text-glow-gold"
        style={{
          fontSize: 'clamp(2.4rem, 6.8vw, 5rem)',
          fontWeight: 700,
          color: '#E8C98D',
          lineHeight: 1.15,
          marginBottom: 14,
          position: 'relative',
          zIndex: 12,
          display: 'inline-flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 14
        }}
      >
        <span>HAPPY BIRTHDAY, AMMUU!</span>
        <Heart size={42} fill="#D9C9EB" color="#E8C98D" strokeWidth={1.6} />
      </motion.h1>

      {/* Subtitles */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="font-cursive text-glow-lavender"
        style={{
          fontSize: 'clamp(2rem, 5vw, 3.4rem)',
          color: '#D9C9EB',
          lineHeight: 1.3,
          marginBottom: 14,
          position: 'relative',
          zIndex: 12
        }}
      >
        Keep smiling. Keep shining. Keep being YOU.
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.8 }}
        className="font-fairytale"
        style={{
          fontSize: 'clamp(1.15rem, 2.8vw, 1.6rem)',
          fontStyle: 'italic',
          color: '#F3EBDD',
          maxWidth: 680,
          lineHeight: 1.6,
          marginBottom: 36,
          position: 'relative',
          zIndex: 12
        }}
      >
        "Here's to a lifetime of friendship, memories, and happiness. ❤️"
      </motion.p>

      {/* Replay Button */}
      <motion.button
        onClick={() => {
          playSparkleSound();
          onRestart();
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="btn-magical box-glow-gold"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        style={{ position: 'relative', zIndex: 12 }}
      >
        <RotateCcw size={20} />
        <span>Replay Our Little World ✨</span>
      </motion.button>
    </motion.div>
  );
}
