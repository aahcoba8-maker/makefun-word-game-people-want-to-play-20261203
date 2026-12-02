// game.js — the rules and the score of Syllable Storm.
//
// State is kept in one plain object so the screen can render it and the
// tests can read it. A round is 60 seconds by default (or 20 for a quick
// round): syllables rain into a 7-slot tray, the player taps tray tiles in
// order to build a word, and submitting a real bank word clears those tiles
// and scores. A wrong guess shakes, costs the combo, and keeps the tiles.

import { isBankWord } from "./words.js";
import { DropQueue, TRAY_SIZE, dropIntervalMs } from "./drops.js";

export const ROUND_STANDARD_SECONDS = 60;
export const ROUND_QUICK_SECONDS = 20;
export const TOSS_PENALTY = 5;

// Titles handed out on the end screen, by final score. The bar is set so
// a good human round earns Scout or Surfer and only a near-perfect round
// earns Wizard: a flawless scripted playthrough scored 1,855, and a focused
// human lands nearer 400–900.
export function titleForScore(score) {
  if (score >= 800) return "Word Wizard";
  if (score >= 450) return "Storm Surfer";
  if (score >= 180) return "Syllable Scout";
  return "Cloud Cadet";
}

// Points for one spelled word: ten per letter, plus a streak bonus that
// grows with every word in a row, so chaining words pays.
export function pointsFor(word, combo) {
  return word.length * 10 + Math.max(0, combo - 1) * 20;
}

export function newGame(roundSeconds = ROUND_STANDARD_SECONDS) {
  return {
    phase: "idle", // idle | playing | over
    roundSeconds,
    secondsLeft: roundSeconds,
    elapsedSeconds: 0,
    tray: [], // tiles waiting to be used, left to right
    wordBar: [], // tiles the player tapped, in the order tapped
    score: 0,
    combo: 0,
    bestCombo: 0,
    wordsFound: [], // { word, points } in the order they were spelled
    bestWord: null, // { word, points }
    feedback: null, // { kind: "word" | "miss" | "lost" | "toss", text }
    lostCount: 0, // syllables the storm ate while the tray was full
    drops: new DropQueue(),
    dropTimerMs: 0,
  };
}

// One tick of the rain clock. Returns the tile that just fell, or null
// when nothing fell yet. A tile that falls onto a full tray is lost.
export function tickRain(state, deltaMs) {
  state.dropTimerMs += deltaMs;
  const interval = dropIntervalMs(state.elapsedSeconds, state.roundSeconds);
  if (state.dropTimerMs < interval) return null;
  state.dropTimerMs -= interval;
  const tile = state.drops.takeNext();
  if (state.tray.length >= TRAY_SIZE) {
    state.lostCount += 1;
    state.feedback = { kind: "lost", text: `The storm ate "${tile.text.toUpperCase()}" — tray was full!` };
    return null;
  }
  state.tray.push(tile);
  return tile;
}

// Tap a tray tile: it moves to the word bar, keeping the tapped order.
export function tapTrayTile(state, tileId) {
  const index = state.tray.findIndex((tile) => tile.id === tileId);
  if (index === -1) return false;
  const [tile] = state.tray.splice(index, 1);
  state.wordBar.push(tile);
  return true;
}

// Tap a word-bar tile: it goes back to the tray, at the end of the row.
export function untapWordTile(state, tileId) {
  const index = state.wordBar.findIndex((tile) => tile.id === tileId);
  if (index === -1) return false;
  const [tile] = state.wordBar.splice(index, 1);
  state.tray.push(tile);
  return true;
}

// Clear the word bar, sending every tile back to the tray.
export function clearWordBar(state) {
  while (state.wordBar.length > 0) {
    state.tray.push(state.wordBar.pop());
  }
}

// Toss the newest tray tile into the storm: minus five points, combo lost.
export function tossNewestTile(state) {
  if (state.tray.length === 0) return false;
  const tile = state.tray.pop();
  state.score = Math.max(0, state.score - TOSS_PENALTY);
  state.combo = 0;
  state.feedback = { kind: "toss", text: `Tossed "${tile.text.toUpperCase()}" away (−${TOSS_PENALTY} pts)` };
  return true;
}

// Submit the word bar. A real bank word clears its tiles, scores, and
// grows the combo; anything else shakes, breaks the combo, keeps the tiles.
export function submitWord(state) {
  if (state.wordBar.length === 0) return { ok: false, reason: "empty" };
  const word = state.wordBar.map((tile) => tile.text).join("");
  if (!isBankWord(word)) {
    state.combo = 0;
    state.feedback = { kind: "miss", text: `"${word.toUpperCase()}" is not a word — try another combo` };
    return { ok: false, reason: "not-a-word", word };
  }
  state.combo += 1;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  const points = pointsFor(word, state.combo);
  state.score += points;
  const found = { word, points };
  state.wordsFound.push(found);
  if (!state.bestWord || points > state.bestWord.points) state.bestWord = found;
  state.wordBar = [];
  const comboNote = state.combo > 1 ? ` — ${state.combo} in a row!` : "";
  state.feedback = { kind: "word", text: `${word.toUpperCase()}! +${points} pts${comboNote}` };
  return { ok: true, word, points, combo: state.combo };
}

// One second of the round clock. Returns true when the round just ended.
export function tickClock(state) {
  state.secondsLeft -= 1;
  state.elapsedSeconds += 1;
  if (state.secondsLeft <= 0) {
    state.secondsLeft = 0;
    state.phase = "over";
    return true;
  }
  return false;
}
