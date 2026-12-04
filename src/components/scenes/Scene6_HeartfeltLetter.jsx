import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { playSparkleSound } from '../../utils/soundEffects';
import { fireHeartConfetti } from '../../utils/confetti';

const LETTER_PARAGRAPHS = [
  "Happy Birthday, Ammuu! ❤️",

  "Honestly, I don't think a few words will ever be enough to explain how much your friendship means to me.",

  "You are one of those people with whom I can share literally everything. Adu happiest moments agirbodu, the stupidest things, random conversations, personal problems, atwa yav dina namge mans sari anstilla andaga, I know I can always share them with you.",

  "Nam bagge en special ansuthe andre we never have to pretend to be someone else. We can be completely ourselves, talk about anything and everything, laugh over the smallest things, and even share the things we might not tell anyone else.",

  "I genuinely feel lucky to have someone like you in my life.",

  "And you know what I wish for the most? I hope we never lose this bond. I hope that even after years pass, life busy adrunu, after we take different paths and face different challenges, we still remain the same two people who share everything with each other.",

  "I want us to keep sharing our all the little things in between.",

  "I don't just want this friendship for today or for a few years. I hope we stay like this until our very last breath. That's how much this bond means to me.",

  "On your special day, I wish you endless happiness, good health, success, peace, and all the beautiful things you deserve.",

  "Never stop smiling, never stop being yourself, and never forget how special you are.",

  "Once again, happiest birthday, Ammuu!",

  "And remember, no matter how much life changes, nan nin jothe prati kshandallu irtini... ❤️"
];

export default function Scene6_HeartfeltLetter({ onNext }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    playSparkleSound();
    fireHeartConfetti();
    setIsOpen(true);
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
        padding: '20px 16px',
        zIndex: 10
      }}
    >
      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* FLOATING CLOSED WARM IVORY ENVELOPE WITH CHAMPAGNE GOLD WAX SEAL */
          <motion.div
            key="envelope-closed"
            initial={{ scale: 0.8, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -40 }}
            transition={{ duration: 0.7 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center'
            }}
          >
            {/* Header */}
            <div style={{ marginBottom: 24 }}>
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
                <Sparkles size={16} /> A Pure Heartfelt Message
              </span>

              <h2
                className="font-fairytale text-glow-gold"
                style={{
                  fontSize: 'clamp(2rem, 5vw, 3.4rem)',
                  color: '#F3EBDD',
                  fontWeight: 700
                }}
              >
                A Little Something From My Heart...
              </h2>
            </div>

            {/* 3D Animated Floating Warm Ivory Envelope */}
            <motion.div
              animate={{
                y: [-8, 8, -8],
                rotate: [-1.5, 1.5, -1.5]
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              onClick={handleOpen}
              style={{
                position: 'relative',
                width: 288,
                height: 194,
                background: 'linear-gradient(135deg, #FBF7F0 0%, #F3EBDD 60%, #E7DCC8 100%)',
                borderRadius: '16px',
                border: '1.5px solid rgba(232, 201, 141, 0.8)',
                boxShadow: '0 22px 50px rgba(10, 20, 17, 0.5), 0 0 28px rgba(232, 201, 141, 0.2)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '10px 0 32px',
                overflow: 'hidden'
              }}
            >
              {/* Envelope Flap Lines */}
              <svg
                width="288"
                height="194"
                viewBox="0 0 288 194"
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none'
                }}
              >
                {/* Top Flap */}
                <polygon
                  points="0,0 288,0 144,112"
                  fill="#EDE3D1"
                  stroke="rgba(196, 158, 90, 0.45)"
                  strokeWidth="1.5"
                />
                {/* Bottom Fold */}
                <polygon
                  points="0,194 288,194 144,92"
                  fill="#E4D7C1"
                  opacity="0.55"
                  stroke="rgba(196, 158, 90, 0.25)"
                  strokeWidth="1"
                />
              </svg>

              {/* Glowing Champagne Gold Wax Seal */}
              <motion.div
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.92 }}
                style={{
                  position: 'relative',
                  width: 58,
                  height: 58,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #F4E1B8, #E8C98D 55%, #B89352 100%)',
                  boxShadow: '0 6px 20px rgba(18, 30, 26, 0.45), inset 2px 2px 4px rgba(251, 247, 240, 0.7)',
                  border: '1px solid rgba(251, 247, 240, 0.8)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 20
                }}
              >
                <Heart size={26} fill="#263B35" color="#263B35" />
              </motion.div>
            </motion.div>

            {/* Open Button */}
            <motion.button
              onClick={handleOpen}
              className="btn-magical box-glow-gold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              <span>Open Your Letter 💌</span>
            </motion.button>
          </motion.div>
        ) : (
          /* UNFOLDED WARM IVORY PERSONAL LETTER CARD */
          <motion.div
            key="letter-opened"
            initial={{ scale: 0.85, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              width: '100%',
              maxWidth: 720,
              maxHeight: 'calc(100vh - 120px)',
              display: 'flex',
              flexDirection: 'column',
              borderRadius: 24,
              overflow: 'hidden',
              background: 'linear-gradient(180deg, #FBF7F0 0%, #F3EBDD 100%)',
              boxShadow: '0 28px 65px rgba(10, 20, 17, 0.55), 0 0 0 1.5px rgba(232, 201, 141, 0.75)',
              border: '1px solid rgba(232, 201, 141, 0.6)'
            }}
          >
            {/* Letter Header Bar */}
            <div
              style={{
                padding: '16px 24px 12px',
                borderBottom: '1px dashed rgba(196, 158, 90, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'rgba(169, 187, 165, 0.16)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: '1.2rem' }}>💌</span>
                <span
                  className="font-fairytale"
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: '#263B35'
                  }}
                >
                  From the heart, to Ammuu
                </span>
              </div>
              <span
                style={{
                  fontSize: '0.85rem',
                  color: '#6B5B7B',
                  fontStyle: 'italic',
                  fontWeight: 500
                }}
              >
                Scroll to read ✨
              </span>
            </div>

            {/* Scrollable Handwritten Content on Warm Ivory */}
            <div
              style={{
                padding: '24px clamp(18px, 4vw, 40px)',
                overflowY: 'auto',
                WebkitOverflowScrolling: 'touch',
                flex: 1
              }}
            >
              {LETTER_PARAGRAPHS.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + idx * 0.1, duration: 0.6 }}
                  className="font-handwriting"
                  style={{
                    fontSize: idx === 0 ? 'clamp(1.85rem, 4vw, 2.45rem)' : 'clamp(1.32rem, 2.8vw, 1.65rem)',
                    fontWeight: idx === 0 ? 700 : 600,
                    color: idx === 0 ? '#263B35' : '#2E443D',
                    lineHeight: 1.62,
                    marginBottom: 16
                  }}
                >
                  {para}
                </motion.p>
              ))}

              {/* Sign-off */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + LETTER_PARAGRAPHS.length * 0.1, duration: 0.6 }}
                style={{
                  marginTop: 24,
                  paddingTop: 18,
                  borderTop: '1px dashed rgba(196, 158, 90, 0.45)',
                  textAlign: 'right'
                }}
              >
                <p
                  className="font-cursive"
                  style={{
                    fontSize: 'clamp(2rem, 5vw, 2.7rem)',
                    color: '#6B5B7B',
                    lineHeight: 1.2
                  }}
                >
                  With lots of love,
                </p>
                <p
                  className="font-cursive"
                  style={{
                    fontSize: 'clamp(1.9rem, 4.5vw, 2.5rem)',
                    color: '#263B35',
                    fontWeight: 'bold',
                    marginTop: 4
                  }}
                >
                  Your Best Friend ❤️
                </p>
              </motion.div>
            </div>

            {/* Letter Bottom Action Footer */}
            <div
              style={{
                padding: '14px 20px',
                borderTop: '1px solid rgba(196, 158, 90, 0.3)',
                background: 'rgba(169, 187, 165, 0.16)',
                display: 'flex',
                justifyContent: 'center'
              }}
            >
              <motion.button
                onClick={() => {
                  playSparkleSound();
                  onNext();
                }}
                className="btn-magical box-glow-gold"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                style={{ padding: '12px 28px', fontSize: '1.15rem' }}
              >
                <span>A Blooming Surprise for You 🌿</span>
                <ArrowRight size={18} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
