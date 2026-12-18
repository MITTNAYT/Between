// Warm Acoustic Web Audio Synthesizer for tactile cardstock & felt-instrument feedback
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Helper: play a warm low-passed tone (resembles felt mallet / kalimba instead of raw digital sine/triangle)
 */
function playWarmTone(ctx, { freq = 440, endFreq = null, startTime = ctx.currentTime, duration = 0.22, gainPeak = 0.045, type = 'triangle', cutoff = 1350 }) {
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  if (endFreq && endFreq !== freq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + Math.min(duration, 0.14));
  }

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(cutoff, startTime);
  filter.Q.setValueAtTime(0.7, startTime);

  // Soft 8ms attack eliminates harsh digital clicks
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

/**
 * Helper: play filtered paper/linen noise burst
 */
function playPaperBrush(ctx, { startTime = ctx.currentTime, duration = 0.1, startFreq = 1100, endFreq = 500, q = 1.4, gainPeak = 0.045 }) {
  const length = Math.max(128, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  // Smooth pink-ish fade envelope baked into noise buffer
  for (let i = 0; i < length; i++) {
    const progress = i / length;
    const windowEnv = Math.sin(progress * Math.PI);
    data[i] = (Math.random() * 2 - 1) * windowEnv;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(startFreq, startTime);
  filter.frequency.exponentialRampToValueAtTime(Math.max(80, endFreq), startTime + duration);
  filter.Q.setValueAtTime(q, startTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(gainPeak, startTime + Math.min(0.015, duration * 0.25));
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start(startTime);
  noise.stop(startTime + duration + 0.01);
}

/**
 * Subtle warm wooden / tabletop micro-tap on button press
 */
export function playClickSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    playWarmTone(ctx, {
      freq: 210,
      endFreq: 95,
      startTime: t,
      duration: 0.038,
      gainPeak: 0.04,
      type: 'sine',
      cutoff: 700
    });
    playPaperBrush(ctx, {
      startTime: t,
      duration: 0.024,
      startFreq: 1400,
      endFreq: 750,
      q: 1.2,
      gainPeak: 0.022
    });
  } catch (e) {
    // Audio context may be restricted before user gesture
  }
}

/**
 * Soft matte cardstock glide when advancing or swiping cards
 */
export function playCardSlideSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    playPaperBrush(ctx, {
      startTime: t,
      duration: 0.13,
      startFreq: 1250,
      endFreq: 520,
      q: 1.3,
      gainPeak: 0.055
    });

    playWarmTone(ctx, {
      freq: 135,
      endFreq: 68,
      startTime: t + 0.01,
      duration: 0.06,
      gainPeak: 0.03,
      type: 'sine',
      cutoff: 450
    });
  } catch (e) {}
}

/**
 * Crisp organic paper turn when flipping a card
 */
export function playCardFlipSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    playPaperBrush(ctx, {
      startTime: t,
      duration: 0.11,
      startFreq: 850,
      endFreq: 1650,
      q: 1.5,
      gainPeak: 0.055
    });

    playWarmTone(ctx, {
      freq: 185,
      endFreq: 82,
      startTime: t + 0.015,
      duration: 0.055,
      gainPeak: 0.032,
      type: 'sine',
      cutoff: 600
    });
  } catch (e) {}
}

/**
 * Delicate multi-card paper riffle when shuffling wildcards or vote prompts
 */
export function playCardShuffleSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    [0, 0.035, 0.072, 0.11].forEach((delay, idx) => {
      playPaperBrush(ctx, {
        startTime: t + delay,
        duration: 0.045,
        startFreq: 1100 + idx * 140,
        endFreq: 620 + idx * 80,
        q: 1.7,
        gainPeak: 0.04
      });
    });
  } catch (e) {}
}

/**
 * Cozy felt-piano fifth chime for subtle confirmations
 */
export function playChimeSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    playWarmTone(ctx, {
      freq: 392.0, // G4
      startTime: t,
      duration: 0.48,
      gainPeak: 0.04,
      type: 'triangle',
      cutoff: 1150
    });
    playWarmTone(ctx, {
      freq: 587.33, // D5
      startTime: t + 0.045,
      duration: 0.52,
      gainPeak: 0.034,
      type: 'sine',
      cutoff: 1400
    });
  } catch (e) {}
}

/**
 * Warm lo-fi acoustic chord swell for session ritual completion
 */
export function playHandshakeSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    // Gentle Fmaj9 chord (F4, A4, C5, E5, G5)
    const notes = [349.23, 440.0, 523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      playWarmTone(ctx, {
        freq,
        startTime: t + idx * 0.09,
        duration: 0.72,
        gainPeak: 0.034,
        type: 'triangle',
        cutoff: 1300
      });
    });
  } catch (e) {}
}

let lastReactionTime = 0;
let reactionComboStep = 0;

/**
 * Cozy acoustic kalimba & felt-instrument feedback for live reactions
 */
export function playReactionSound(emojiOrType = '❤️', forcedStep = null) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = Date.now();
    if (forcedStep !== null) {
      reactionComboStep = forcedStep;
    } else if (now - lastReactionTime < 1100) {
      reactionComboStep = (reactionComboStep + 1) % 5;
    } else {
      reactionComboStep = 0;
    }
    lastReactionTime = now;

    // Gentle bounded pentatonic lift (capped at 1.5x so rapid combos stay warm, never piercing)
    const PENTATONIC = [1.0, 1.125, 1.25, 1.333, 1.5];
    const pitchFactor = PENTATONIC[reactionComboStep % PENTATONIC.length];

    const t = ctx.currentTime;
    const emoji = typeof emojiOrType === 'string' ? emojiOrType : '❤️';

    if (emoji === '❤️' || emoji === 'heart' || emoji === '🫶' || emoji === '💋' || emoji === '🥰' || emoji === '💌') {
      // Warm felt piano dyad (D4 + A4)
      playWarmTone(ctx, {
        freq: 349.23 * pitchFactor,
        startTime: t,
        duration: 0.28,
        gainPeak: 0.045,
        type: 'triangle',
        cutoff: 1200
      });
      playWarmTone(ctx, {
        freq: 523.25 * pitchFactor,
        startTime: t + 0.02,
        duration: 0.3,
        gainPeak: 0.038,
        type: 'sine',
        cutoff: 1350
      });
    } else if (emoji === '🥂' || emoji === 'cheers') {
      // Soft crystal marimba clink (warm, never shrill)
      playWarmTone(ctx, {
        freq: 783.99 * pitchFactor,
        startTime: t,
        duration: 0.26,
        gainPeak: 0.04,
        type: 'sine',
        cutoff: 1700
      });
      playWarmTone(ctx, {
        freq: 1046.5 * pitchFactor,
        startTime: t + 0.015,
        duration: 0.24,
        gainPeak: 0.03,
        type: 'sine',
        cutoff: 1800
      });
    } else if (emoji === '✨' || emoji === 'magic' || emoji === 'sparkles') {
      // Gentle kalimba 3-note shimmer
      [587.33, 739.99, 880.0].forEach((freq, idx) => {
        playWarmTone(ctx, {
          freq: freq * pitchFactor,
          startTime: t + idx * 0.04,
          duration: 0.22,
          gainPeak: 0.032,
          type: 'triangle',
          cutoff: 1500
        });
      });
    } else if (emoji === '🔥' || emoji === 'fire' || emoji === 'electric') {
      // Warm hand-drum thump + soft ember brush
      playWarmTone(ctx, {
        freq: 220 * pitchFactor,
        endFreq: 95,
        startTime: t,
        duration: 0.11,
        gainPeak: 0.055,
        type: 'sine',
        cutoff: 750
      });
      playPaperBrush(ctx, {
        startTime: t,
        duration: 0.06,
        startFreq: 1300,
        endFreq: 700,
        q: 1.4,
        gainPeak: 0.028
      });
    } else if (emoji === '🫂' || emoji === 'embrace') {
      // Deep soothing cello-like fifth (C4 + G4)
      playWarmTone(ctx, {
        freq: 261.63 * pitchFactor,
        startTime: t,
        duration: 0.34,
        gainPeak: 0.048,
        type: 'triangle',
        cutoff: 950
      });
      playWarmTone(ctx, {
        freq: 392.0 * pitchFactor,
        startTime: t,
        duration: 0.34,
        gainPeak: 0.036,
        type: 'sine',
        cutoff: 1100
      });
    } else {
      // Soft kalimba pluck for 🥺, 🥹, 🫣, 🌙, 💭, 🕊️
      playWarmTone(ctx, {
        freq: 493.88 * pitchFactor,
        startTime: t,
        duration: 0.22,
        gainPeak: 0.042,
        type: 'triangle',
        cutoff: 1300
      });
    }
  } catch (e) {}
}

export function toggleAmbientSoundscape() {
  return false;
}

export function getIsSoundscapePlaying() {
  return false;
}

/**
 * Organic, warm double-pulse heartbeat sound
 */
export function playHeartbeatPulse() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    playWarmTone(ctx, {
      freq: 76,
      endFreq: 48,
      startTime: t,
      duration: 0.09,
      gainPeak: 0.07,
      type: 'sine',
      cutoff: 320
    });
    playWarmTone(ctx, {
      freq: 68,
      endFreq: 42,
      startTime: t + 0.12,
      duration: 0.11,
      gainPeak: 0.055,
      type: 'sine',
      cutoff: 300
    });
  } catch (e) {}
}
