import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Lock } from 'lucide-react';
import { playSparkleSound } from '../../utils/soundEffects';
import { fireGoldenSparkles } from '../../utils/confetti';
import { BotanicalBloom, BotanicalButterfly } from '../BotanicalBloom';

const GARDEN_FLOWERS = [
  {
    id: 1,
    name: 'Lavender Orchid',
    variant: 'orchid',
    petalColor: '#D9C9EB',
    innerPetalColor: '#F3EBDD',
    centerColor: '#E8C98D',
    secret: 'Your laughter is contagious and makes every dark day bright! ✨',
    glowColor: 'rgba(217, 201, 235, 0.75)'
  },
  {
    id: 2,
    name: 'Champagne Blossom',
    variant: 'lotus',
    petalColor: '#E8C98D',
    innerPetalColor: '#FBF7F0',
    centerColor: '#D9C9EB',
    secret: 'A friendship as genuine, pure, and rare as gold 💛',
    glowColor: 'rgba(232, 201, 141, 0.8)'
  },
  {
    id: 3,
    name: 'Ivory Lotus',
    variant: 'lotus',
    petalColor: '#F3EBDD',
    innerPetalColor: '#D9C9EB',
    centerColor: '#E8C98D',
    secret: 'Thank you for always being my safe haven and calm space 🌿',
    glowColor: 'rgba(243, 235, 221, 0.8)'
  },
  {
    id: 4,
    name: 'Sage Rose',
    variant: 'rose',
    petalColor: '#A9BBA5',
    innerPetalColor: '#F3EBDD',
    centerColor: '#E8C98D',
    secret: 'You bring effortless warmth and serenity wherever you go ✨',
    glowColor: 'rgba(169, 187, 165, 0.8)'
  },
  {
    id: 5,
    name: 'Twilight Iris',
    variant: 'orchid',
    petalColor: '#D9C9EB',
    innerPetalColor: '#E8C98D',
    centerColor: '#F3EBDD',
    secret: 'Forever grateful for every single conversation and memory 💜',
    glowColor: 'rgba(217, 201, 235, 0.8)'
  }
];

export default function Scene7_MagicalGarden({ onNext }) {
  const [bloomedFlowers, setBloomedFlowers] = useState([]);
  const [activeSecret, setActiveSecret] = useState(null);

  const allFlowersBloomed = bloomedFlowers.length >= GARDEN_FLOWERS.length;

  const handleBloom = (flower, e) => {
    playSparkleSound();

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    fireGoldenSparkles(x, y);

    if (!bloomedFlowers.includes(flower.id)) {
      setBloomedFlowers((prev) => [...prev, flower.id]);
    }
    setActiveSecret(flower.secret);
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
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '84px 20px 36px',
        zIndex: 10
      }}
    >
      {/* Fluttering Botanical Butterflies Across Garden */}
      <div
        style={{
          position: 'absolute',
          top: '24%',
          left: '10%',
          animation: 'butterflyFly 14s infinite linear',
          pointerEvents: 'none'
        }}
      >
        <div style={{ animation: 'wingFlap 0.28s infinite ease-in-out' }}>
          <BotanicalButterfly size={36} primaryColor="#D9C9EB" accentColor="#E8C98D" />
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: '44%',
          left: '68%',
          animation: 'butterflyFly 18s infinite linear',
          animationDelay: '-6s',
          pointerEvents: 'none'
        }}
      >
        <div style={{ animation: 'wingFlap 0.25s infinite ease-in-out' }}>
          <BotanicalButterfly size={30} primaryColor="#F3EBDD" accentColor="#E8C98D" />
        </div>
      </div>

      {/* Top Garden Title & Poetic Line */}
      <div style={{ textAlign: 'center', maxWidth: 720 }}>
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
          <Sparkles size={16} /> Tap the blossoms to make them bloom!
        </span>

        <h2
          className="font-fairytale text-glow-gold"
          style={{
            fontSize: 'clamp(1.75rem, 4.3vw, 2.9rem)',
            color: '#F3EBDD',
            fontWeight: 700,
            lineHeight: 1.2
          }}
        >
          "Just like these flowers, I hope your life keeps blooming with happiness."
        </h2>

        <p style={{ color: '#A9BBA5', fontSize: '0.95rem', marginTop: 8, fontWeight: 500 }}>
          Bloomed: {bloomedFlowers.length} / {GARDEN_FLOWERS.length} blossoms
        </p>
      </div>

      {/* Secret Note Card Toast in Warm Ivory */}
      <AnimatePresence>
        {activeSecret && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: -20 }}
            className="glass-card"
            style={{
              position: 'absolute',
              top: '33%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 40,
              padding: '16px 28px',
              borderRadius: 20,
              maxWidth: 480,
              width: '88%',
              textAlign: 'center',
              border: '1.5px solid rgba(232, 201, 141, 0.85)',
              boxShadow: '0 18px 44px rgba(10, 20, 17, 0.5)'
            }}
          >
            <p
              className="font-handwriting"
              style={{
                fontSize: 'clamp(1.35rem, 3.2vw, 1.75rem)',
                color: '#263B35',
                fontWeight: 700,
                lineHeight: 1.4
              }}
            >
              {activeSecret}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Garden Meadow with Interactive Botanical Flowers */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 920,
          minHeight: 280,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          flexWrap: 'wrap',
          gap: 8
        }}
      >
        {GARDEN_FLOWERS.map((flower) => {
          const isBloomed = bloomedFlowers.includes(flower.id);

          return (
            <motion.div
              key={flower.id}
              onClick={(e) => handleBloom(flower, e)}
              whileHover={{ scale: 1.2, rotate: 6 }}
              whileTap={{ scale: 0.9 }}
              animate={{
                y: isBloomed ? [-5, 5, -5] : 0,
                scale: isBloomed ? 1.15 : 1
              }}
              transition={{
                y: { duration: 3, repeat: Infinity, ease: 'easeInOut' }
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                cursor: 'pointer',
                padding: 12,
                margin: 6,
                zIndex: 25
              }}
            >
              <div
                style={{
                  filter: isBloomed
                    ? `drop-shadow(0 0 18px ${flower.glowColor})`
                    : 'drop-shadow(0 6px 12px rgba(10, 20, 17, 0.35))',
                  transition: 'filter 0.4s ease'
                }}
              >
                <BotanicalBloom
                  variant={flower.variant}
                  size={78}
                  petalColor={flower.petalColor}
                  innerPetalColor={flower.innerPetalColor}
                  centerColor={flower.centerColor}
                  leafColor="#A9BBA5"
                />
              </div>

              <span
                className="font-fairytale"
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  color: isBloomed ? '#E8C98D' : '#A9BBA5',
                  marginTop: 6,
                  letterSpacing: '0.02em'
                }}
              >
                {flower.name}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Button to Scene 8: Friendship Promise (Unlocked after lighting up all 5 flowers) */}
      <div style={{ textAlign: 'center', marginTop: 10 }}>
        <motion.button
          disabled={!allFlowersBloomed}
          onClick={() => {
            if (!allFlowersBloomed) return;
            playSparkleSound();
            onNext();
          }}
          className={allFlowersBloomed ? 'btn-magical box-glow-gold' : 'glass-pill'}
          whileHover={allFlowersBloomed ? { scale: 1.05 } : undefined}
          whileTap={allFlowersBloomed ? { scale: 0.96 } : undefined}
          style={
            allFlowersBloomed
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
          {allFlowersBloomed ? (
            <>
              <span>Our Friendship Promise 🌙</span>
              <ArrowRight size={20} />
            </>
          ) : (
            <>
              <Lock size={17} />
              <span>
                Light up {GARDEN_FLOWERS.length - bloomedFlowers.length} more flower
                {GARDEN_FLOWERS.length - bloomedFlowers.length === 1 ? '' : 's'} to continue 🌸
              </span>
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}
