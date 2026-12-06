// High-Fidelity Organic UI Sound System (Web Audio API)

export type SoundProfile = 'organic' | 'mechanical' | 'minimal';
export type SoundVolume = 'low' | 'medium' | 'high';

interface AudioConfig {
  enabled: boolean;
  profile: SoundProfile;
  volume: SoundVolume;
}

const CONFIG_KEY = 'aryan_audio_config_v2';

const VOLUME_MULTIPLIERS: Record<SoundVolume, number> = {
  low: 0.35,
  medium: 0.65,
  high: 1.0
};

let audioCtx: AudioContext | null = null;
let lastHoverTime = 0;
const HOVER_THROTTLE_MS = 65;

// Load persisted configuration or defaults
function loadConfig(): AudioConfig {
  if (typeof window === 'undefined') {
    return { enabled: true, profile: 'organic', volume: 'medium' };
  }
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        enabled: parsed.enabled ?? true,
        profile: parsed.profile ?? 'organic',
        volume: parsed.volume ?? 'medium'
      };
    }
  } catch {
    // Fallback on parse failure
  }
  return { enabled: true, profile: 'organic', volume: 'medium' };
}

let currentConfig: AudioConfig = loadConfig();

function saveConfig(config: AudioConfig) {
  currentConfig = config;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
      // Dispatch custom event for reactive UI updates
      window.dispatchEvent(new CustomEvent('aryan-audio-config-changed', { detail: config }));
    } catch {
      // Storage unavailable
    }
  }
}

export const getAudioConfig = (): AudioConfig => ({ ...currentConfig });

export const isSfxEnabled = (): boolean => currentConfig.enabled;

export const setSfxEnabled = (enabled: boolean): void => {
  saveConfig({ ...currentConfig, enabled });
};

export const setSoundProfile = (profile: SoundProfile): void => {
  saveConfig({ ...currentConfig, profile });
};

export const setSoundVolume = (volume: SoundVolume): void => {
  saveConfig({ ...currentConfig, volume });
};

// Safe AudioContext getter with gesture unlock
function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Generate a short burst of shaped acoustic noise for tactile switch snaps
 */
function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const bufferSize = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
  }
  return buffer;
}

/**
 * High-Fidelity 'ui_click' sound effect
 * Multi-layer organic mechanical keycap / ceramic tactile snap
 */
export const playUiClick = (): void => {
  if (!currentConfig.enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const volMult = VOLUME_MULTIPLIERS[currentConfig.volume];

  try {
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(volMult, now);
    masterGain.connect(ctx.destination);

    if (currentConfig.profile === 'organic') {
      // --- Organic Ceramic / Hardwood Tactile Snap ---
      // Layer 1: Acoustic transient snap (high-pass filtered short impulse)
      const noiseBuffer = createNoiseBuffer(ctx, 0.012);
      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(2600, now);
      bandpass.Q.setValueAtTime(4.0, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.24, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);

      noiseSource.connect(bandpass);
      bandpass.connect(noiseGain);
      noiseGain.connect(masterGain);
      noiseSource.start(now);

      // Layer 2: Warm body thump (rapid damped sine pitch envelope)
      const bodyOsc = ctx.createOscillator();
      const bodyGain = ctx.createGain();

      bodyOsc.type = 'triangle';
      bodyOsc.frequency.setValueAtTime(180, now);
      bodyOsc.frequency.exponentialRampToValueAtTime(45, now + 0.038);

      bodyGain.gain.setValueAtTime(0.35, now);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);

      bodyOsc.connect(bodyGain);
      bodyGain.connect(masterGain);

      bodyOsc.start(now);
      bodyOsc.stop(now + 0.04);

    } else if (currentConfig.profile === 'mechanical') {
      // --- Tactile Mechanical Switch (Sharp, crisp click) ---
      const clickOsc = ctx.createOscillator();
      const clickGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      filter.type = 'highpass';
      filter.frequency.setValueAtTime(1800, now);

      clickOsc.type = 'square';
      clickOsc.frequency.setValueAtTime(3200, now);
      clickOsc.frequency.exponentialRampToValueAtTime(400, now + 0.015);

      clickGain.gain.setValueAtTime(0.18, now);
      clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

      clickOsc.connect(filter);
      filter.connect(clickGain);
      clickGain.connect(masterGain);

      clickOsc.start(now);
      clickOsc.stop(now + 0.02);

    } else {
      // --- Minimalist Soft Haptic Tap ---
      const softOsc = ctx.createOscillator();
      const softGain = ctx.createGain();

      softOsc.type = 'sine';
      softOsc.frequency.setValueAtTime(140, now);
      softOsc.frequency.exponentialRampToValueAtTime(50, now + 0.025);

      softGain.gain.setValueAtTime(0.16, now);
      softGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);

      softOsc.connect(softGain);
      softGain.connect(masterGain);

      softOsc.start(now);
      softOsc.stop(now + 0.026);
    }
  } catch {
    // Ignore restricted audio before user interaction
  }
};

/**
 * High-Fidelity 'ui_hover' sound effect
 * Ultra-subtle, airy tactile micro-tick with rapid throttle protection
 */
export const playUiHover = (): void => {
  if (!currentConfig.enabled) return;

  const realNow = performance.now();
  if (realNow - lastHoverTime < HOVER_THROTTLE_MS) return;
  lastHoverTime = realNow;

  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const volMult = VOLUME_MULTIPLIERS[currentConfig.volume];

  try {
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(volMult, now);
    masterGain.connect(ctx.destination);

    if (currentConfig.profile === 'organic') {
      // Gentle airy brush tick (resonant whisper)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.016);

      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(now);
      osc.stop(now + 0.017);

    } else if (currentConfig.profile === 'mechanical') {
      // Crisp micro tick
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1100, now);
      osc.frequency.exponentialRampToValueAtTime(500, now + 0.012);

      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(now);
      osc.stop(now + 0.013);

    } else {
      // Ultra-soft quiet haptic tick
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.01);

      gain.gain.setValueAtTime(0.012, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.01);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(now);
      osc.stop(now + 0.011);
    }
  } catch {
    // Ignore restricted audio
  }
};

/**
 * Backward compatibility aliases for existing codebase
 */
export const playTactileClick = playUiClick;
export const playHoverTick = playUiHover;

/**
 * Success chord for confirmations and terminal executions
 */
export const playSuccessChord = (): void => {
  if (!currentConfig.enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const volMult = VOLUME_MULTIPLIERS[currentConfig.volume];

  try {
    const freqs = [330, 495, 660];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.025);

      gain.gain.setValueAtTime(0.035 * volMult, now + i * 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.025 + 0.14);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + i * 0.025);
      osc.stop(now + i * 0.025 + 0.15);
    });
  } catch {
    // Ignore
  }
};
