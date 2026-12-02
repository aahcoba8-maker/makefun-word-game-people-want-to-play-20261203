// audio.js — the sounds of Syllable Storm, made with the Web Audio API.
//
// No sound files are shipped: every bleep is an oscillator shaped in code,
// so the game stays a handful of text files with no network and no assets.
// The audio context is created on the player's first click, because browsers
// only allow sound after a user gesture.

let context = null;
let muted = false;

function ensureContext() {
  if (context === null) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    context = new AudioContext();
  }
  if (context.state === "suspended") context.resume();
  return context;
}

export function isMuted() {
  return muted;
}

export function toggleMuted() {
  muted = !muted;
  return muted;
}

// One short note: a sine or triangle wave that slides a little in pitch
// and fades out, so clicks feel soft and wins feel bright.
function note(frequency, durationMs, type = "sine", volume = 0.12, slideTo = null) {
  if (muted) return;
  const audio = ensureContext();
  if (!audio) return;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, audio.currentTime);
  if (slideTo !== null) {
    oscillator.frequency.exponentialRampToValueAtTime(slideTo, audio.currentTime + durationMs / 1000);
  }
  gain.gain.setValueAtTime(volume, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + durationMs / 1000);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start();
  oscillator.stop(audio.currentTime + durationMs / 1000 + 0.02);
}

export function playTap() {
  note(620, 70, "triangle", 0.08, 780);
}

export function playDrop() {
  note(340, 90, "sine", 0.06, 260);
}

export function playWord(combo) {
  // A rising arpeggio: one extra note per word in the streak.
  const steps = [523, 659, 784, 1047];
  const count = Math.min(steps.length, 1 + combo);
  steps.slice(0, count).forEach((frequency, i) => {
    setTimeout(() => note(frequency, 140, "triangle", 0.12), i * 70);
  });
}

export function playMiss() {
  note(180, 180, "sawtooth", 0.07, 120);
}

export function playToss() {
  note(420, 120, "sine", 0.07, 180);
}

export function playTick() {
  note(880, 50, "square", 0.04);
}

export function playEnd() {
  [392, 523, 659, 784].forEach((frequency, i) => {
    setTimeout(() => note(frequency, 200, "triangle", 0.11), i * 110);
  });
}
