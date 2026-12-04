import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { playSparkleSound } from '../../utils/soundEffects';

export default function Scene8_FriendshipPromise({ onNext }) {
  const quoteLines = [
    "Some friendships are not measured by how long we have known each other, but by how comfortable we feel being ourselves.",
    "And I'm genuinely grateful that I found that kind of friendship in you.",
    "Here's to countless more memories, endless conversations, silly moments, and a friendship that lasts a lifetime."
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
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
        color: '#F3EBDD'
      }}
    >
      {/* Glowing Moon Centerpiece Top */}
      <motion.div
        initial={{ y: -30, opacity: 0, scale: 0.8 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        style={{
          position: 'relative',
          marginBottom: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {/* Soft Champagne & Lavender Moon Halo */}
        <div
          style={{
            position: 'absolute',
            width: 150,
            height: 150,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(232, 201, 141, 0.35) 0%, rgba(217, 201, 235, 0.14) 60%, transparent 100%)',
            filter: 'blur(18px)'
          }}
        />

        {/* Crescent Moon */}
        <motion.div
          animate={{
            y: [-4, 4, -4],
            rotate: [-2, 2, -2]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          style={{
            fontSize: '3.6rem',
            filter: 'drop-shadow(0 0 20px rgba(232, 201, 141, 0.7))'
          }}
        >
          🌙
        </motion.div>
      </motion.div>

      {/* Quote Container */}
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        {quoteLines.map((line, idx) => (
          <motion.p
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + idx * 0.7, duration: 0.9 }}
            className="font-fairytale"
            style={{
              fontSize: 'clamp(1.2rem, 3vw, 1.85rem)',
              lineHeight: 1.6,
              color: idx === 1 ? '#D9C9EB' : '#F3EBDD',
              textShadow: '0 2px 14px rgba(10, 20, 17, 0.55)',
              marginBottom: 16
            }}
          >
            "{line}"
          </motion.p>
        ))}

        {/* Highlighted Climax Promise */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.6, duration: 1 }}
          style={{
            marginTop: 28,
            padding: '13px 28px',
            borderRadius: 999,
            background: 'rgba(38, 59, 53, 0.72)',
            backdropFilter: 'blur(14px)',
            border: '1px solid rgba(232, 201, 141, 0.55)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: '0 0 32px rgba(232, 201, 141, 0.22)'
          }}
        >
          <span
            className="font-fairytale text-glow-gold"
            style={{
              fontSize: 'clamp(1.35rem, 3.4vw, 2.05rem)',
              fontWeight: 700,
              color: '#E8C98D'
            }}
          >
            Not just for today. Not just for a few years. But forever. ❤️
          </span>
        </motion.div>
      </div>

      {/* Button to Grand Finale */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.4, duration: 0.7 }}
        style={{ marginTop: 40 }}
      >
        <motion.button
          onClick={() => {
            playSparkleSound();
            onNext();
          }}
          className="btn-magical box-glow-gold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
        >
          <span>Grand Birthday Finale ✨</span>
          <ArrowRight size={20} />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
