// bootstrap.js — the entry point: wires the screen to the rules and runs
// the two clocks of a round (the rain every 100 ms, the countdown every
// second). The round length the player picked on the start screen is kept
// here until START is pressed.

import {
  newGame,
  submitWord,
  tapTrayTile,
  tickClock,
  tickRain,
  tossNewestTile,
  untapWordTile,
  clearWordBar,
  ROUND_STANDARD_SECONDS,
} from "./game.js";
import { renderAll, bindControls } from "./ui.js";
import {
  playDrop,
  playEnd,
  playMiss,
  playTap,
  playTick,
  playToss,
  playWord,
  toggleMuted,
} from "./audio.js";
import { WORD_LIST } from "./words.js";

let state = newGame(ROUND_STANDARD_SECONDS);
let pickedSeconds = ROUND_STANDARD_SECONDS;
let rainTimer = null;
let clockTimer = null;
let feedbackTimer = null;
let feedbackShown = null;

function stopClocks() {
  if (rainTimer !== null) clearInterval(rainTimer);
  if (clockTimer !== null) clearInterval(clockTimer);
  rainTimer = null;
  clockTimer = null;
}

function showFeedbackForAWhile() {
  // Arm the hide timer once per feedback message: re-arming it on every
  // rain tick would keep the banner up forever.
  if (!state.feedback || feedbackShown === state.feedback) return;
  feedbackShown = state.feedback;
  if (feedbackTimer !== null) clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => {
    state.feedback = null;
    feedbackShown = null;
    renderAll(state);
  }, 2200);
}

function startClocks() {
  stopClocks();
  // The rain falls in small steps so a new tile can land at any moment.
  rainTimer = setInterval(() => {
    if (state.phase !== "playing") return;
    const fell = tickRain(state, 100);
    if (fell) playDrop();
    if (state.feedback) showFeedbackForAWhile();
    renderAll(state);
  }, 100);
  // The round clock ticks once a second; the last ten seconds tick aloud.
  clockTimer = setInterval(() => {
    if (state.phase !== "playing") return;
    const ended = tickClock(state);
    if (ended) {
      stopClocks();
      playEnd();
    } else if (state.secondsLeft <= 10) {
      playTick();
    }
    renderAll(state);
  }, 1000);
}

function startRound() {
  state = newGame(pickedSeconds);
  state.phase = "playing";
  feedbackShown = null;
  renderAll(state);
  startClocks();
}

bindControls({
  onPickRound(seconds) {
    pickedSeconds = seconds;
  },
  onStart() {
    startRound();
  },
  onPlayAgain() {
    state = newGame(pickedSeconds);
    state.phase = "idle";
    renderAll(state);
  },
  onSubmit() {
    if (state.phase !== "playing") return;
    const result = submitWord(state);
    if (result.ok) playWord(result.combo);
    else if (result.reason === "not-a-word") playMiss();
    showFeedbackForAWhile();
    renderAll(state);
  },
  onClear() {
    if (state.phase !== "playing") return;
    clearWordBar(state);
    renderAll(state);
  },
  onToss() {
    if (state.phase !== "playing") return;
    if (tossNewestTile(state)) playToss();
    showFeedbackForAWhile();
    renderAll(state);
  },
  onTapTile(tileId) {
    if (state.phase !== "playing") return;
    if (tapTrayTile(state, tileId)) playTap();
    renderAll(state);
  },
  onUntapTile(tileId) {
    if (state.phase !== "playing") return;
    if (untapWordTile(state, tileId)) playTap();
    renderAll(state);
  },
  onUntapLast() {
    if (state.phase !== "playing") return;
    const last = state.wordBar[state.wordBar.length - 1];
    if (last && untapWordTile(state, last.id)) playTap();
    renderAll(state);
  },
  onToggleMute() {
    return toggleMuted();
  },
});

renderAll(state);

// A small read-only handle for automated playtests: the state, the round
// length, and the word bank, so a headless run can see the tray, find a
// buildable word, and drive real clicks through the real buttons.
window.SyllableStorm = {
  getState: () => state,
  getPickedSeconds: () => pickedSeconds,
  words: WORD_LIST,
};
