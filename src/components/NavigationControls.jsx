import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Maximize2, Minimize2 } from 'lucide-react';
import { playSparkleSound } from '../utils/soundEffects';
import { BotanicalBloom } from './BotanicalBloom';

export default function NavigationControls({
  currentScene,
  onSelectScene,
  isMusicPlaying = false,
  onToggleMusic
}) {
  const [isFullscreen, setIsFullscreen] = useState(() =>
    Boolean(document.fullscreenElement || document.webkitFullscreenElement)
  );

  useEffect(() => {
    const syncFullscreen = () => {
      setIsFullscreen(Boolean(document.fullscreenElement || document.webkitFullscreenElement));
    };
    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('webkitfullscreenchange', syncFullscreen);
    };
  }, []);

  const handleToggleMusic = () => {
    if (onToggleMusic) {
      onToggleMusic();
    }
  };

  const handleToggleFullscreen = () => {
    playSparkleSound();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  const sceneLabels = [
    'Welcome',
    'Countdown',
    'Reveal',
    'Balloons',
    'Cake',
    'Letter',
    'Garden',
    'Promise',
    'Finale'
  ];

  return (
    <>
      {/* Top Floating Botanical Glassmorphism Bar */}
      <header
        style={{
          position: 'fixed',
          top: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'calc(100% - 32px)',
          maxWidth: 980,
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '9px 18px',
          borderRadius: 9999,
          pointerEvents: 'auto'
        }}
        className="glass-pill"
      >
        {/* Brand / Fairytale Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            cursor: 'pointer'
          }}
          onClick={() => onSelectScene(0)}
        >
          <BotanicalBloom size={26} petalColor="#D9C9EB" innerPetalColor="#F3EBDD" centerColor="#E8C98D" leafColor="#A9BBA5" />
          <span
            className="font-cursive"
            style={{
              fontSize: '1.45rem',
              color: '#F3EBDD',
              fontWeight: 'bold',
              letterSpacing: '0.04em'
            }}
          >
            For Ammuu
          </span>
          <span
            style={{
              fontSize: '0.75rem',
              padding: '2px 9px',
              borderRadius: 12,
              background: 'rgba(217, 201, 235, 0.16)',
              border: '1px solid rgba(217, 201, 235, 0.35)',
              color: '#D9C9EB',
              fontWeight: 600
            }}
          >
            Dec 5
          </span>
        </div>

        {/* Center Progress Dots */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6
          }}
          aria-label="Scene navigation"
        >
          {sceneLabels.map((label, idx) => {
            const isActive = currentScene === idx;
            const isCompleted = currentScene > idx;

            return (
              <button
                key={label}
                onClick={() => {
                  playSparkleSound();
                  onSelectScene(idx);
                }}
                title={`Jump to ${label}`}
                style={{
                  height: 9,
                  width: isActive ? 24 : 9,
                  borderRadius: 999,
                  border: 'none',
                  background: isActive
                    ? 'linear-gradient(90deg, #E8C98D, #D9C9EB)'
                    : isCompleted
                    ? '#A9BBA5'
                    : 'rgba(243, 235, 221, 0.25)',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: isActive ? '0 0 10px rgba(232, 201, 141, 0.6)' : 'none'
                }}
              />
            );
          })}
        </nav>

        {/* Right Action Icons: Music & Fullscreen */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            onClick={handleToggleMusic}
            title={isMusicPlaying ? 'Mute Music' : 'Play Magical Music Box'}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: isMusicPlaying ? 'rgba(232, 201, 141, 0.2)' : 'rgba(243, 235, 221, 0.1)',
              border: isMusicPlaying ? '1px solid rgba(232, 201, 141, 0.55)' : '1px solid rgba(243, 235, 221, 0.25)',
              padding: '6px 12px',
              borderRadius: 999,
              cursor: 'pointer',
              color: isMusicPlaying ? '#E8C98D' : '#F3EBDD',
              fontSize: '0.85rem',
              fontWeight: 500,
              transition: 'all 0.2s ease'
            }}
          >
            {isMusicPlaying ? (
              <>
                <Volume2 size={16} />
                <span className="hide-on-mobile" style={{ fontSize: '0.8rem' }}>Music On</span>
              </>
            ) : (
              <>
                <VolumeX size={16} />
                <span className="hide-on-mobile" style={{ fontSize: '0.8rem' }}>Music Off</span>
              </>
            )}
          </button>

          <button
            onClick={handleToggleFullscreen}
            data-fullscreen-allow="true"
            title="Toggle Fullscreen"
            style={{
              background: 'rgba(243, 235, 221, 0.1)',
              border: '1px solid rgba(243, 235, 221, 0.25)',
              padding: 7,
              borderRadius: 999,
              cursor: 'pointer',
              color: '#F3EBDD',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease'
            }}
          >
            {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        </div>
      </header>

      <style>{`
        @media (max-width: 640px) {
          .hide-on-mobile {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
