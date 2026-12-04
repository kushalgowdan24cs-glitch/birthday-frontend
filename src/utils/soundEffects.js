/**
 * Web Audio API Sound Synthesizer Engine
 * 100% self-contained audio for magical ambient music box, balloon pops,
 * sparkles, chimes, fireworks, and microphone candle blowing detection.
 */

let audioCtx = null;
let isMusicActive = false;
let musicInterval = null;
let masterGain = null;
let musicGain = null;
let sfxGain = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
      
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.8, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);

      musicGain = audioCtx.createGain();
      musicGain.gain.setValueAtTime(0.35, audioCtx.currentTime);
      musicGain.connect(masterGain);

      sfxGain = audioCtx.createGain();
      sfxGain.gain.setValueAtTime(0.65, audioCtx.currentTime);
      sfxGain.connect(masterGain);
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Synthesize a music box note with pure tone, overtone, and gentle bell decay
 */
function playMusicBoxNote(freq, time, duration = 1.2, volume = 0.4) {
  const ctx = getAudioContext();
  if (!ctx || !musicGain) return;

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const noteGain = ctx.createGain();

  // Primary tone (pure sine bell)
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, time);

  // Subtle shimmer harmonic (2x octave with lower volume)
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(freq * 2, time);

  const now = time;
  noteGain.gain.setValueAtTime(0.001, now);
  noteGain.gain.linearRampToValueAtTime(volume, now + 0.015);
  // Exponential decay typical of Victorian music boxes
  noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc1.connect(noteGain);
  osc2.connect(noteGain);
  noteGain.connect(musicGain);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + duration);
  osc2.stop(now + duration);
}

/**
 * Fairytale Music Box Arpeggio Pattern (gentle, emotional, magical melody)
 * Uses high-register music box pentatonic / lyrical frequencies
 */
const MELODY_FREQS = [
  // C5, E5, G5, B5, C6 arpeggios + heartfelt resolution
  523.25, 659.25, 783.99, 987.77, 1046.50,
  880.00, 783.99, 659.25, 587.33, 659.25,
  783.99, 1046.50, 1174.66, 1318.51, 1046.50,
  880.00, 783.99, 659.25, 523.25, 659.25,
  698.46, 783.99, 880.00, 1046.50, 987.77,
  880.00, 783.99, 659.25, 587.33, 523.25
];

const BASS_FREQS = [
  261.63, 329.63, 392.00, 440.00,
  349.23, 392.00, 261.63, 329.63
];

let melodyStep = 0;
let bassStep = 0;

export function startFairytaleMusic() {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (isMusicActive) return;
  isMusicActive = true;

  const stepTime = 380; // ms per music box pluck

  musicInterval = setInterval(() => {
    if (!isMusicActive) return;
    const now = ctx.currentTime;

    // Melody note
    const freq = MELODY_FREQS[melodyStep % MELODY_FREQS.length];
    playMusicBoxNote(freq, now, 1.4, 0.35);

    // Occasional gentle low bass chime
    if (melodyStep % 4 === 0) {
      const bassFreq = BASS_FREQS[bassStep % BASS_FREQS.length];
      playMusicBoxNote(bassFreq, now, 2.0, 0.25);
      bassStep++;
    }

    melodyStep++;
  }, stepTime);
}

export function stopFairytaleMusic() {
  isMusicActive = false;
  if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
}

export function toggleMusic() {
  if (isMusicActive) {
    stopFairytaleMusic();
    return false;
  } else {
    startFairytaleMusic();
    return true;
  }
}

export function getMusicState() {
  return isMusicActive;
}

/**
 * Pop sound effect for balloons
 */
export function playBalloonPopSound() {
  const ctx = getAudioContext();
  if (!ctx || !sfxGain) return;

  const now = ctx.currentTime;
  
  // Noise buffer for snap
  const bufferSize = ctx.sampleRate * 0.08;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }

  const whiteNoise = ctx.createBufferSource();
  whiteNoise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1200, now);
  filter.frequency.exponentialRampToValueAtTime(100, now + 0.08);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.9, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

  // Add low body thump
  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(160, now);
  osc.frequency.exponentialRampToValueAtTime(40, now + 0.1);
  oscGain.gain.setValueAtTime(0.6, now);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  whiteNoise.connect(filter);
  filter.connect(gain);
  gain.connect(sfxGain);

  osc.connect(oscGain);
  oscGain.connect(sfxGain);

  whiteNoise.start(now);
  osc.start(now);
  whiteNoise.stop(now + 0.08);
  osc.stop(now + 0.1);
}

/**
 * Sparkle / Chime sound for button clicks, flower blooms, magical transitions
 */
export function playSparkleSound() {
  const ctx = getAudioContext();
  if (!ctx || !sfxGain) return;

  const now = ctx.currentTime;
  const notes = [1318.51, 1567.98, 1975.53, 2637.02, 3135.96]; // E6, G6, B6, E7, G7

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const noteTime = now + idx * 0.055;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, noteTime);

    gain.gain.setValueAtTime(0.001, noteTime);
    gain.gain.linearRampToValueAtTime(0.3, noteTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.6);

    osc.connect(gain);
    gain.connect(sfxGain);

    osc.start(noteTime);
    osc.stop(noteTime + 0.6);
  });
}

/**
 * Candle blowing breath / puff sound
 */
export function playCandleBlowSound() {
  const ctx = getAudioContext();
  if (!ctx || !sfxGain) return;

  const now = ctx.currentTime;
  const bufferSize = ctx.sampleRate * 0.5;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(600, now);
  filter.frequency.linearRampToValueAtTime(250, now + 0.5);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(0.4, now + 0.15);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(sfxGain);

  noise.start(now);
  noise.stop(now + 0.5);
}

/**
 * Firework launch and burst sound
 */
export function playFireworkBurstSound() {
  const ctx = getAudioContext();
  if (!ctx || !sfxGain) return;

  const now = ctx.currentTime;
  
  // Whistle / Ascent
  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(400, now);
  osc.frequency.exponentialRampToValueAtTime(1400, now + 0.25);
  oscGain.gain.setValueAtTime(0.2, now);
  oscGain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);

  osc.connect(oscGain);
  oscGain.connect(sfxGain);
  osc.start(now);
  osc.stop(now + 0.25);

  // Thud / Boom after 0.25s
  setTimeout(() => {
    if (!ctx || !sfxGain) return;
    const boomTime = ctx.currentTime;
    
    // Low frequency boom
    const boomOsc = ctx.createOscillator();
    const boomGain = ctx.createGain();
    boomOsc.type = 'triangle';
    boomOsc.frequency.setValueAtTime(120, boomTime);
    boomOsc.frequency.exponentialRampToValueAtTime(30, boomTime + 0.6);
    boomGain.gain.setValueAtTime(0.8, boomTime);
    boomGain.gain.exponentialRampToValueAtTime(0.001, boomTime + 0.6);

    boomOsc.connect(boomGain);
    boomGain.connect(sfxGain);
    boomOsc.start(boomTime);
    boomOsc.stop(boomTime + 0.6);

    // Crackle sparkles
    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        const cTime = ctx.currentTime;
        const cOsc = ctx.createOscillator();
        const cGain = ctx.createGain();
        cOsc.type = 'sine';
        cOsc.frequency.setValueAtTime(1800 + Math.random() * 800, cTime);
        cGain.gain.setValueAtTime(0.15, cTime);
        cGain.gain.exponentialRampToValueAtTime(0.001, cTime + 0.2);

        cOsc.connect(cGain);
        cGain.connect(sfxGain);
        cOsc.start(cTime);
        cOsc.stop(cTime + 0.2);
      }, 50 + i * 80);
    }
  }, 230);
}

/**
 * Real-time Microphone Blow Detector
 * Uses Web Audio API AnalyserNode to detect blowing breath noise
 */
export function startBlowingDetection(onBlowDetected, onError) {
  let stream = null;
  let audioContext = null;
  let analyser = null;
  let animationFrameId = null;
  let blowConsecutiveCount = 0;

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    if (onError) onError('Microphone access is not supported by this browser.');
    return () => {};
  }

  navigator.mediaDevices.getUserMedia({ audio: true })
    .then((s) => {
      stream = s;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioContext = new AudioCtx();
      const source = audioContext.createMediaStreamSource(stream);

      analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.3;
      source.connect(analyser);

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      function checkAudio() {
        if (!analyser) return;
        analyser.getByteFrequencyData(dataArray);

        // Blowing into a microphone concentrates turbulent energy in low bins (bins 1-15: ~50Hz-1200Hz)
        let lowEnergy = 0;
        const lowBins = 14;
        for (let i = 1; i <= lowBins; i++) {
          lowEnergy += dataArray[i];
        }
        const avgLow = lowEnergy / lowBins;

        // Threshold for human breath onto mic
        if (avgLow > 55) {
          blowConsecutiveCount++;
          if (blowConsecutiveCount >= 5) { // sustained for ~100-150ms
            onBlowDetected();
            cleanup();
            return;
          }
        } else {
          blowConsecutiveCount = Math.max(0, blowConsecutiveCount - 1);
        }

        animationFrameId = requestAnimationFrame(checkAudio);
      }

      checkAudio();
    })
    .catch((err) => {
      console.warn('Microphone permission or access error:', err);
      if (onError) onError(err.message || 'Microphone access denied');
    });

  function cleanup() {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      stream = null;
    }
    if (audioContext && audioContext.state !== 'closed') {
      audioContext.close();
      audioContext = null;
    }
  }

  return cleanup;
}
