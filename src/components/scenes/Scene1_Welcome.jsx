import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Volume2, VolumeX, Music } from 'lucide-react';
import { BotanicalBloom } from '../BotanicalBloom';

export default function Scene1_Welcome({ onNext, onSetMusic }) {
  const [showMusicModal, setShowMusicModal] = useState(false);

  const handleEnter = () => {
    setShowMusicModal(true);
  };

  const handleMusicChoice = (enableMusic) => {
    if (onSetMusic) {
      onSetMusic(enableMusic);
    }
    setShowMusicModal(false);
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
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
        zIndex: 10
      }}
    >
      {/* Subtle Ambient Champagne Aura */}
      <div className="light-rays" />

      {/* Decorative Floating Botanical Garden Trio */}
      <motion.div
        animate={{
          y: [-8, 8, -8],
          rotate: [-2.5, 2.5, -2.5]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          marginBottom: 18,
          filter: 'drop-shadow(0 8px 20px rgba(232, 201, 141, 0.25))'
        }}
      >
        <BotanicalBloom variant="orchid" size={56} petalColor="#D9C9EB" innerPetalColor="#F3EBDD" centerColor="#E8C98D" leafColor="#A9BBA5" />
        <BotanicalBloom variant="lotus" size={68} petalColor="#F3EBDD" innerPetalColor="#D9C9EB" centerColor="#E8C98D" leafColor="#A9BBA5" />
        <BotanicalBloom variant="rose" size={56} petalColor="#A9BBA5" innerPetalColor="#F3EBDD" centerColor="#E8C98D" leafColor="#A9BBA5" />
      </motion.div>

      {/* Fairytale Welcome Header */}
      <motion.div
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{ maxWidth: 760 }}
      >
        <span
          className="glass-pill"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 18px',
            borderRadius: 999,
            fontSize: '0.92rem',
            color: '#E8C98D',
            fontWeight: 600,
            letterSpacing: '0.03em',
            marginBottom: 20
          }}
        >
          <Sparkles size={15} /> A Fairytale for{' '}
          <span className="font-fairytale" style={{ fontWeight: 700, fontSize: '1.1em' }}>
            Ammuu
          </span>
        </span>

        <h1
          className="font-fairytale text-glow-gold"
          style={{
            fontSize: 'clamp(2.2rem, 5.5vw, 4.2rem)',
            fontWeight: 600,
            lineHeight: 1.15,
            color: '#F3EBDD',
            marginBottom: 20
          }}
        >
          Someone Very Special Is About To Be Celebrated...
        </h1>

        <p
          className="font-sans"
          style={{
            fontSize: 'clamp(1.08rem, 2.3vw, 1.38rem)',
            color: '#A9BBA5',
            fontWeight: 400,
            lineHeight: 1.6,
            maxWidth: 580,
            margin: '0 auto 36px'
          }}
        >
          A little world, created with lots of love, just for you.
        </p>

        {/* Enter Button */}
        <motion.button
          onClick={handleEnter}
          className="btn-magical box-glow-gold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <span>Enter Your Surprise</span>
          <Sparkles size={20} />
        </motion.button>
      </motion.div>

      {/* Decorative Bottom Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.88 }}
        transition={{ delay: 1.2, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: 36,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          fontSize: '0.88rem',
          color: '#D9C9EB'
        }}
      >
        <Heart size={14} fill="#E8C98D" color="#E8C98D" />
        <span>Turn on your sound for the full fairytale experience</span>
      </motion.div>

      {/* Music Preference Pop-up after clicking Enter Your Surprise */}
      <AnimatePresence>
        {showMusicModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              background: 'rgba(17, 29, 25, 0.8)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20
            }}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel"
              style={{
                maxWidth: 440,
                width: '100%',
                borderRadius: 24,
                padding: '30px 26px',
                textAlign: 'center',
                border: '1.5px solid rgba(232, 201, 141, 0.55)',
                boxShadow: '0 24px 60px rgba(8, 16, 13, 0.65), 0 0 32px rgba(232, 201, 141, 0.16)'
              }}
            >
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: '50%',
                  background: 'rgba(232, 201, 141, 0.16)',
                  border: '1px solid rgba(232, 201, 141, 0.5)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#E8C98D',
                  marginBottom: 16
                }}
              >
                <Music size={26} />
              </div>

              <h3
                className="font-fairytale text-glow-gold"
                style={{
                  fontSize: 'clamp(1.7rem, 4vw, 2.2rem)',
                  color: '#F3EBDD',
                  fontWeight: 700,
                  marginBottom: 10
                }}
              >
                Would You Like Music?
              </h3>

              <p
                className="font-sans"
                style={{
                  fontSize: '0.98rem',
                  color: '#A9BBA5',
                  lineHeight: 1.6,
                  marginBottom: 26
                }}
              >
                Choose whether to play the gentle fairytale music box while exploring your surprise.
              </p>

              <div
                style={{
                  display: 'flex',
                  gap: 12,
                  flexWrap: 'wrap',
                  justifyContent: 'center'
                }}
              >
                <motion.button
                  onClick={() => handleMusicChoice(true)}
                  className="btn-magical box-glow-gold"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  style={{ flex: '1 1 160px', padding: '13px 20px', fontSize: '1.15rem' }}
                >
                  <Volume2 size={18} />
                  <span>Music On</span>
                </motion.button>

                <motion.button
                  onClick={() => handleMusicChoice(false)}
                  className="glass-pill"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    flex: '1 1 160px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    padding: '13px 20px',
                    borderRadius: 9999,
                    fontFamily: 'var(--font-fairytale)',
                    fontSize: '1.15rem',
                    fontWeight: 600,
                    color: '#F3EBDD',
                    border: '1px solid rgba(217, 201, 235, 0.45)',
                    cursor: 'pointer'
                  }}
                >
                  <VolumeX size={18} />
                  <span>Music Off</span>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
