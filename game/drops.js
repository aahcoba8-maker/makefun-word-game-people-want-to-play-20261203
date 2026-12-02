// drops.js — the rain: syllables falling from the storm cloud into the tray.
//
// The engine always rains one whole bank word at a time (its syllables in a
// shuffled order), so the tray never fills with pieces that spell nothing.
// A new piece falls every couple of seconds, faster as the round goes on.
// When the tray is full the falling piece is lost to the storm instead of
// ending the round: the player keeps playing, the round ends on the clock.

import { randomWord, shuffledParts } from "./words.js";

export const TRAY_SIZE = 7;
export const DROP_START_MS = 2600;
export const DROP_END_MS = 1500;

// One falling piece: a syllable with a unique id so the tray can tell two
// identical-looking pieces apart (two "er" tiles are different tiles).
let nextTileId = 1;

export function makeTile(text) {
  return { id: nextTileId++, text };
}

// The rain queue: the shuffled syllables of the word currently raining,
// plus the word after it, so the "next up" preview always has something.
export class DropQueue {
  constructor() {
    this.pending = [];
    this.lastWord = "";
    this.refill();
  }

  refill() {
    const word = randomWord(this.lastWord);
    this.lastWord = word;
    this.pending.push(...shuffledParts(word).map(makeTile));
  }

  // The next piece to fall, refilling the queue from a fresh bank word
  // whenever the current word's syllables have all rained down.
  takeNext() {
    if (this.pending.length === 0) this.refill();
    return this.pending.shift();
  }

  // The piece after the next one, shown in the cloud as a preview.
  peekAfterNext() {
    if (this.pending.length > 0) return this.pending[0];
    return null;
  }
}

// How fast the rain falls at this point in the round: it starts slow and
// speeds up linearly to the end, so the last seconds feel like a storm.
export function dropIntervalMs(elapsedSeconds, roundSeconds) {
  const progress = Math.min(1, Math.max(0, elapsedSeconds / roundSeconds));
  return DROP_START_MS + (DROP_END_MS - DROP_START_MS) * progress;
}
