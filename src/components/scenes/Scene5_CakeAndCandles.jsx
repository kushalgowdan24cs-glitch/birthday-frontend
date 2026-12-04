import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Wind, Sparkles, Heart } from 'lucide-react';
import { playCandleBlowSound, playSparkleSound, startBlowingDetection } from '../../utils/soundEffects';
import { fireGoldenSparkles, fireHeartConfetti } from '../../utils/confetti';
import { BotanicalBloom } from '../BotanicalBloom';

export default function Scene5_CakeAndCandles({ onNext }) {
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [isDimmed, setIsDimmed] = useState(false);
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [micStatusMsg, setMicStatusMsg] = useState('');

  // Handle extinguishing candles with momentary ambient dimming
  const handleExtinguish = () => {
    if (candlesBlown) return;

    playCandleBlowSound();
    setCandlesBlown(true);
    setIsDimmed(true);
    setIsListeningMic(false);

    setTimeout(() => {
      setIsDimmed(false);
      playSparkleSound();
      fireGoldenSparkles(0.5, 0.45);
      fireHeartConfetti();
    }, 650);
  };

  // Setup Web Audio API microphone blow detector
  const handleEnableMic = () => {
    setIsListeningMic(true);
    setMicStatusMsg('Listening... Blow directly into your microphone!');

    const cleanup = startBlowingDetection(
      () => {
        handleExtinguish();
        setMicStatusMsg('Wish received! ✨');
      },
      () => {
        setIsListeningMic(false);
        setMicStatusMsg('Mic unavailable. Use the "Blow Out Candles" button below!');
      }
    );

    return cleanup;
  };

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
      {/* Momentary candle-extinguish lighting dim */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(14, 24, 21, 0.55)',
          opacity: isDimmed ? 1 : 0,
          transition: 'opacity 0.6s ease',
          pointerEvents: 'none',
          zIndex: 2
        }}
      />

      {/* Header Messages */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{ marginBottom: 20, position: 'relative', zIndex: 12 }}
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
          <Sparkles size={16} /> A Moment of Pure Magic
        </span>

        <h2
          className="font-fairytale text-glow-gold"
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.4rem)',
            color: '#F3EBDD',
            fontWeight: 700,
            lineHeight: 1.15
          }}
        >
          Make a Wish, Ammuu! ✨
        </h2>

        <p
          className="font-sans"
          style={{
            fontSize: 'clamp(1rem, 2.2vw, 1.25rem)',
            color: '#A9BBA5',
            marginTop: 6
          }}
        >
          Take a deep breath and blow out your candles!
        </p>
      </motion.div>

      {/* Centered Ivory & Champagne Gold Animated Birthday Cake */}
      <div
        style={{
          position: 'relative',
          width: 280,
          height: 235,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          margin: '10px 0 28px',
          zIndex: 12
        }}
      >
        {/* Warm Champagne Candlelight Aura */}
        <div
          style={{
            position: 'absolute',
            bottom: 30,
            width: 280,
            height: 120,
            borderRadius: '50%',
            background: candlesBlown
              ? 'rgba(217, 201, 235, 0.14)'
              : 'radial-gradient(circle, rgba(232, 201, 141, 0.42) 0%, rgba(243, 235, 221, 0.14) 65%, transparent 100%)',
            filter: 'blur(22px)',
            transition: 'background 0.8s ease'
          }}
        />

        {/* 3 Animated Candles on Cake */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 32,
            marginBottom: 0,
            zIndex: 15
          }}
        >
          {[1, 2, 3].map((candleIdx) => (
            <div
              key={candleIdx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative'
              }}
            >
              {/* Candle Flame or Smoke */}
              <AnimatePresence>
                {!candlesBlown ? (
                  <motion.div
                    key="flame"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    style={{
                      width: 13,
                      height: 24,
                      borderRadius: '50% 50% 35% 35% / 60% 60% 40% 40%',
                      background: 'radial-gradient(ellipse at 50% 60%, #FBF7F0 0%, #F4E1B8 38%, #E8C98D 72%, #C49E5A 100%)',
                      boxShadow: '0 0 14px #E8C98D, 0 0 26px rgba(232, 201, 141, 0.7)',
                      animation: 'candleFlicker 1.8s infinite ease-in-out',
                      animationDelay: `${candleIdx * 0.2}s`,
                      marginBottom: 2
                    }}
                  />
                ) : (
                  <motion.div
                    key="smoke"
                    initial={{ opacity: 0.8, y: 0, scale: 0.5 }}
                    animate={{
                      opacity: [0.8, 0.4, 0],
                      y: [-5, -35, -55],
                      x: [0, (candleIdx % 2 === 0 ? 8 : -8), 0],
                      scale: [0.6, 1.2, 1.8]
                    }}
                    transition={{ duration: 2, ease: 'easeOut' }}
                    style={{
                      width: 8,
                      height: 12,
                      borderRadius: '50%',
                      background: 'rgba(243, 235, 221, 0.5)',
                      filter: 'blur(2.5px)',
                      marginBottom: 2
                    }}
                  />
                )}
              </AnimatePresence>

              {/* Candle Wick */}
              <div
                style={{
                  width: 2,
                  height: 6,
                  background: '#3B352D'
                }}
              />

              {/* Ivory & Champagne Gold Striped Candle Pillar */}
              <div
                style={{
                  width: 12,
                  height: 38,
                  borderRadius: '3px 3px 0 0',
                  background: 'repeating-linear-gradient(45deg, #E8C98D, #E8C98D 5px, #FBF7F0 5px, #FBF7F0 10px)',
                  boxShadow: '0 2px 6px rgba(10, 20, 17, 0.3)'
                }}
              />
            </div>
          ))}
        </div>

        {/* Top Cake Tier - Warm Ivory Frosting with Gold Rim */}
        <div
          style={{
            position: 'relative',
            width: 174,
            height: 54,
            background: 'linear-gradient(180deg, #FBF7F0 0%, #F3EBDD 65%, #E7DCC8 100%)',
            borderRadius: '14px 14px 6px 6px',
            border: '1.5px solid rgba(232, 201, 141, 0.85)',
            boxShadow: '0 8px 18px rgba(10, 20, 17, 0.3)',
            zIndex: 10
          }}
        >
          {/* Decorative Ivory Scalloped Frosting */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 12,
              background: 'repeating-radial-gradient(circle at 10px 0, #FBF7F0, #FBF7F0 7px, transparent 8.5px)',
              backgroundSize: '20px 12px'
            }}
          />
          {/* Gold Band & Delicate Botanical Accent Flowers */}
          <div
            style={{
              position: 'absolute',
              bottom: 6,
              left: 0,
              right: 0,
              height: 3,
              background: 'linear-gradient(90deg, transparent, #E8C98D 20%, #C49E5A 50%, #E8C98D 80%, transparent)'
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: -11,
              left: 14,
              right: 14,
              display: 'flex',
              justifyContent: 'space-between',
              pointerEvents: 'none'
            }}
          >
            <BotanicalBloom size={22} petalColor="#D9C9EB" innerPetalColor="#F3EBDD" centerColor="#E8C98D" leafColor="#A9BBA5" />
            <BotanicalBloom size={22} petalColor="#D9C9EB" innerPetalColor="#F3EBDD" centerColor="#E8C98D" leafColor="#A9BBA5" />
          </div>
        </div>

        {/* Bottom Cake Tier - Ivory & Champagne Gold Detailing */}
        <div
          style={{
            position: 'relative',
            width: 234,
            height: 70,
            background: 'linear-gradient(180deg, #F7F0E3 0%, #EFE4D1 60%, #DFD0B7 100%)',
            borderRadius: '14px 14px 8px 8px',
            border: '1.5px solid rgba(232, 201, 141, 0.9)',
            boxShadow: '0 12px 28px rgba(10, 20, 17, 0.42)',
            marginTop: -6,
            zIndex: 8
          }}
        >
          {/* Gold Piping Line */}
          <div
            style={{
              position: 'absolute',
              top: 18,
              left: 0,
              right: 0,
              height: 2,
              background: 'linear-gradient(90deg, transparent, #E8C98D 15%, #E8C98D 85%, transparent)',
              opacity: 0.85
            }}
          />

          {/* Champagne Gold & Lavender Swag Accent */}
          <div
            style={{
              position: 'absolute',
              top: 24,
              left: 20,
              right: 20,
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'center'
            }}
          >
            <span style={{ color: '#C49E5A', fontSize: '0.7rem' }}>✦</span>
            <span style={{ color: '#A994C7', fontSize: '0.65rem' }}>❖</span>
            <span style={{ color: '#C49E5A', fontSize: '0.7rem' }}>✦</span>
            <span style={{ color: '#A994C7', fontSize: '0.65rem' }}>❖</span>
            <span style={{ color: '#C49E5A', fontSize: '0.7rem' }}>✦</span>
          </div>

          {/* Champagne Gold Pearls */}
          <div
            style={{
              position: 'absolute',
              bottom: 5,
              left: 10,
              right: 10,
              display: 'flex',
              justifyContent: 'space-between'
            }}
          >
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #FBF7F0, #E8C98D 65%, #C49E5A 100%)',
                  boxShadow: '0 1px 3px rgba(26, 42, 37, 0.35)'
                }}
              />
            ))}
          </div>
        </div>

        {/* Champagne Gold Cake Stand */}
        <div
          style={{
            width: 274,
            height: 14,
            background: 'linear-gradient(180deg, #F4E1B8 0%, #E8C98D 55%, #B89352 100%)',
            borderRadius: 999,
            border: '1px solid rgba(251, 247, 240, 0.7)',
            boxShadow: '0 8px 22px rgba(10, 20, 17, 0.45)',
            zIndex: 6
          }}
        />
      </div>

      {/* Post-Blow Reveal Message */}
      <AnimatePresence>
        {candlesBlown && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            style={{ maxWidth: 620, margin: '0 auto 24px', position: 'relative', zIndex: 12 }}
          >
            <p
              className="font-cursive text-glow-gold"
              style={{
                fontSize: 'clamp(1.8rem, 4.2vw, 2.8rem)',
                color: '#E8C98D',
                lineHeight: 1.3
              }}
            >
              "May every little wish in your heart find its way to you. ❤️"
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interaction Controls */}
      <div style={{ position: 'relative', zIndex: 12 }}>
        {!candlesBlown ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12
            }}
          >
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
              {/* Microphone Blow Button */}
              <motion.button
                onClick={handleEnableMic}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="glass-pill"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '12px 24px',
                  borderRadius: 999,
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: isListeningMic ? '#E8C98D' : '#F3EBDD',
                  border: isListeningMic ? '1.5px solid #E8C98D' : '1px solid rgba(217, 201, 235, 0.4)',
                  cursor: 'pointer'
                }}
              >
                <Mic size={18} />
                <span>{isListeningMic ? 'Listening for blow...' : 'Blow using Microphone 🎤'}</span>
              </motion.button>

              {/* Clickable Fallback Button */}
              <motion.button
                onClick={handleExtinguish}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="btn-magical box-glow-gold"
              >
                <Wind size={20} />
                <span>Blow Out Candles 💨</span>
              </motion.button>
            </div>

            {micStatusMsg && (
              <p style={{ fontSize: '0.88rem', color: '#D9C9EB', fontStyle: 'italic' }}>
                {micStatusMsg}
              </p>
            )}
          </div>
        ) : (
          /* Proceed to Heartfelt Letter Button */
          <motion.button
            onClick={() => {
              playSparkleSound();
              onNext();
            }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="btn-magical box-glow-gold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            <span>Read Your Special Letter 💌</span>
            <Heart size={20} fill="#1D2E29" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
