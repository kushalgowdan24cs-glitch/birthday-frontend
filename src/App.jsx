import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, Sparkles } from 'lucide-react';
import BackgroundCanvas from './components/BackgroundCanvas';
import NavigationControls from './components/NavigationControls';
import Scene1_Welcome from './components/scenes/Scene1_Welcome';
import Scene2_Countdown from './components/scenes/Scene2_Countdown';
import Scene3_BirthdayReveal from './components/scenes/Scene3_BirthdayReveal';
import Scene4_BalloonPop from './components/scenes/Scene4_BalloonPop';
import Scene5_CakeAndCandles from './components/scenes/Scene5_CakeAndCandles';
import Scene6_HeartfeltLetter from './components/scenes/Scene6_HeartfeltLetter';
import Scene7_MagicalGarden from './components/scenes/Scene7_MagicalGarden';
import Scene8_FriendshipPromise from './components/scenes/Scene8_FriendshipPromise';
import Scene9_FinalCelebration from './components/scenes/Scene9_FinalCelebration';
import { playSparkleSound, startFairytaleMusic, stopFairytaleMusic, toggleMusic, getMusicState } from './utils/soundEffects';
import './App.css';

// Distinct Midnight Botanical atmospheric background treatments per scene, anchored in Deep Sage (#263B35)
const SCENE_BACKGROUNDS = [
  'radial-gradient(circle at 50% 35%, #304A42 0%, #263B35 55%, #1A2A25 100%)', // 0: Welcome Sanctuary
  'radial-gradient(circle at 50% 50%, #2B423B 0%, #21342E 60%, #172521 100%)', // 1: Cinematic Countdown
  'radial-gradient(circle at 50% 40%, #324D45 0%, #263B35 58%, #192823 100%)', // 2: Grand Reveal
  'linear-gradient(180deg, #1E302B 0%, #263B35 55%, #2E4740 100%)',           // 3: Balloon Sky
  'radial-gradient(circle at 50% 55%, #2F4840 0%, #263B35 55%, #1A2A25 100%)', // 4: Candlelit Cake
  'radial-gradient(circle at 50% 45%, #2B423B 0%, #22352F 60%, #192823 100%)', // 5: Heartfelt Letter
  'radial-gradient(circle at 50% 65%, #314C44 0%, #263B35 55%, #1B2C27 100%)', // 6: Magical Garden
  'radial-gradient(circle at 50% 35%, #1C2E28 0%, #162520 65%, #111D19 100%)', // 7: Night Sky Promise
  'radial-gradient(circle at 50% 42%, #2D463F 0%, #22352F 58%, #162420 100%)', // 8: Grand Finale
];

function isCurrentlyFullscreen() {
  if (document.fullscreenElement || document.webkitFullscreenElement) {
    return true;
  }
  // Support browser F11 fullscreen as well
  return (
    window.innerHeight >= window.screen.height - 2 &&
    window.innerWidth >= window.screen.width - 2
  );
}

function isFullscreenSupported() {
  const el = document.documentElement;
  const apiEnabled = document.fullscreenEnabled ?? document.webkitFullscreenEnabled ?? true;
  return Boolean(apiEnabled && (el.requestFullscreen || el.webkitRequestFullscreen));
}

export default function App() {
  const [currentScene, setCurrentScene] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(() => getMusicState());
  const [showFullscreenModal, setShowFullscreenModal] = useState(false);
  const [fullscreenError, setFullscreenError] = useState('');

  // Enforce mandatory fullscreen whenever any button is pressed outside fullscreen
  useEffect(() => {
    const handleCaptureClick = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      const button = target.closest('button');
      if (!button) return;

      // Allow the fullscreen toggle button and modal fullscreen button to execute
      if (button.dataset.fullscreenAllow === 'true') return;

      if (isFullscreenSupported() && !isCurrentlyFullscreen()) {
        e.preventDefault();
        e.stopPropagation();
        setFullscreenError('');
        setShowFullscreenModal(true);
      }
    };

    const handleFullscreenChange = () => {
      if (isCurrentlyFullscreen()) {
        setShowFullscreenModal(false);
        setFullscreenError('');
      }
    };

    window.addEventListener('click', handleCaptureClick, true);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    window.addEventListener('resize', handleFullscreenChange);

    return () => {
      window.removeEventListener('click', handleCaptureClick, true);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      window.removeEventListener('resize', handleFullscreenChange);
    };
  }, []);

  const handleEnterFullscreen = async () => {
    playSparkleSound();
    const el = document.documentElement;
    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
      }
      setShowFullscreenModal(false);
      setFullscreenError('');
    } catch {
      setFullscreenError('Please allow fullscreen or press F11 to continue.');
    }
  };

  const handleToggleMusic = () => {
    const active = toggleMusic();
    setIsMusicPlaying(active);
    if (active) {
      playSparkleSound();
    }
  };

  const handleSetMusic = (enabled) => {
    if (enabled) {
      playSparkleSound();
      startFairytaleMusic();
      setIsMusicPlaying(true);
    } else {
      stopFairytaleMusic();
      setIsMusicPlaying(false);
    }
  };

  const handleNext = useCallback(() => {
    setCurrentScene((prev) => (prev < 8 ? prev + 1 : 0));
  }, []);

  const handleSelectScene = (index) => {
    setCurrentScene(index);
  };

  const handleRestart = () => {
    setCurrentScene(0);
  };

  // Scene 7 (Index 7: Scene8_FriendshipPromise) triggers Night Mode sky in canvas
  const isNightSky = currentScene === 7;

  return (
    <div
      className="app-container"
      style={{
        background: SCENE_BACKGROUNDS[currentScene] || SCENE_BACKGROUNDS[0]
      }}
    >
      {/* 60FPS Interactive Floating Botanical Petals, Fireflies & Night Sky Canvas */}
      <BackgroundCanvas isNightMode={isNightSky} />

      {/* Floating Top Fairytale Navigation Bar */}
      <NavigationControls
        currentScene={currentScene}
        onSelectScene={handleSelectScene}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
      />

      {/* Main Animated Scene Switcher */}
      <main className="scene-wrapper" role="main">
        <AnimatePresence mode="wait">
          {currentScene === 0 && (
            <Scene1_Welcome key="welcome" onNext={handleNext} onSetMusic={handleSetMusic} />
          )}
          {currentScene === 1 && (
            <Scene2_Countdown key="countdown" onNext={handleNext} />
          )}
          {currentScene === 2 && (
            <Scene3_BirthdayReveal key="reveal" onNext={handleNext} />
          )}
          {currentScene === 3 && (
            <Scene4_BalloonPop key="balloons" onNext={handleNext} />
          )}
          {currentScene === 4 && (
            <Scene5_CakeAndCandles key="cake" onNext={handleNext} />
          )}
          {currentScene === 5 && (
            <Scene6_HeartfeltLetter key="letter" onNext={handleNext} />
          )}
          {currentScene === 6 && (
            <Scene7_MagicalGarden key="garden" onNext={handleNext} />
          )}
          {currentScene === 7 && (
            <Scene8_FriendshipPromise key="promise" onNext={handleNext} />
          )}
          {currentScene === 8 && (
            <Scene9_FinalCelebration key="finale" onRestart={handleRestart} />
          )}
        </AnimatePresence>
      </main>

      {/* Mandatory Fullscreen Gate Modal */}
      <AnimatePresence>
        {showFullscreenModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              background: 'rgba(17, 29, 25, 0.84)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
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
                padding: '32px 26px',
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
                <Maximize2 size={26} />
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
                Fullscreen Mode Required
              </h3>

              <p
                className="font-sans"
                style={{
                  fontSize: '0.98rem',
                  color: '#A9BBA5',
                  lineHeight: 1.6,
                  marginBottom: 24
                }}
              >
                This fairytale was crafted to be experienced in fullscreen. Please switch to fullscreen mode to continue!
              </p>

              <motion.button
                onClick={handleEnterFullscreen}
                data-fullscreen-allow="true"
                className="btn-magical box-glow-gold"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                style={{ width: '100%', padding: '14px 24px', fontSize: '1.2rem' }}
              >
                <span>Make It Fullscreen</span>
                <Sparkles size={19} />
              </motion.button>

              {fullscreenError && (
                <p style={{ marginTop: 14, fontSize: '0.85rem', color: '#D9C9EB' }}>
                  {fullscreenError}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
