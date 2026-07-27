// Web Audio API sound synthesizer with volume control and localStorage persistence

let audioCtx = null;
let soundEnabled = true;
let soundVolume = 0.5; // Default 50%

// Load initial preferences from localStorage if available
if (typeof window !== 'undefined') {
  try {
    const savedEnabled = localStorage.getItem('studyspark_sound_enabled');
    if (savedEnabled !== null) {
      soundEnabled = savedEnabled === 'true';
    }
    const savedVolume = localStorage.getItem('studyspark_sound_volume');
    if (savedVolume !== null) {
      soundVolume = Math.min(Math.max(parseFloat(savedVolume), 0), 1);
    }
  } catch {
    // Ignore localStorage errors
  }
}

export function setSoundEnabled(enabled) {
  soundEnabled = enabled;
  try {
    localStorage.setItem('studyspark_sound_enabled', String(enabled));
  } catch {
    // Ignore localStorage write errors
  }
}

export function getSoundEnabled() {
  return soundEnabled;
}

export function setVolume(volume) {
  soundVolume = Math.min(Math.max(volume, 0), 1);
  try {
    localStorage.setItem('studyspark_sound_volume', String(soundVolume));
  } catch {
    // Ignore localStorage write errors
  }
}

export function getVolume() {
  return soundVolume;
}

function getAudioContext() {
  if (!audioCtx && typeof window !== 'undefined') {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playSound(type = 'click') {
  if (!soundEnabled || soundVolume <= 0) return;

  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    const baseGain = soundVolume * 0.45; // Rich, audible gain baseline

    switch (type) {
      case 'click':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(650, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.05);
        gain.gain.setValueAtTime(baseGain, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
        break;

      case 'flip':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(350, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.08);
        gain.gain.setValueAtTime(baseGain * 1.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
        break;

      case 'select':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.04);
        gain.gain.setValueAtTime(baseGain * 0.9, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        osc.start(now);
        osc.stop(now + 0.04);
        break;

      case 'correct':
        // Double-chime positive chord
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
        gain.gain.setValueAtTime(baseGain * 1.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
        break;

      case 'wrong':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.setValueAtTime(170, now + 0.12);
        gain.gain.setValueAtTime(baseGain * 1.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
        break;

      case 'success':
        // Major chord fanfare
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.09); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.18); // G5
        osc.frequency.setValueAtTime(1046.50, now + 0.27); // C6
        gain.gain.setValueAtTime(baseGain * 1.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.5);
        break;

      default:
        break;
    }
  } catch {
    // Ignore audio errors gracefully
  }
}
