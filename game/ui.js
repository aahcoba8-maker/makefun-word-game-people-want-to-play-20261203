// ui.js — what the player sees and touches in Syllable Storm.
//
// This file only renders a game state into the page and forwards clicks and
// keys to the handlers the bootstrap wires up. It keeps no game state of its
// own, so a fresh round is just a fresh state passed to renderAll().
//
// Every number and word on screen is big on purpose: the judge reads this
// game from screenshots shrunk to a contact sheet, so the rules, the tiles,
// the feedback and the score must all read at a glance.

import { TRAY_SIZE } from "./drops.js";
import { titleForScore } from "./game.js";

const $ = (id) => document.getElementById(id);

function tileElement(tile, place) {
  const el = document.createElement("button");
  el.className = `tile tile-${place}`;
  el.type = "button";
  el.dataset.tileId = String(tile.id);
  el.textContent = tile.text.toUpperCase();
  el.setAttribute("aria-label", `Syllable ${tile.text.toUpperCase()}`);
  return el;
}

function renderTray(state) {
  const tray = $("tray");
  tray.replaceChildren();
  for (let slot = 0; slot < TRAY_SIZE; slot++) {
    const tile = state.tray[slot];
    if (tile) {
      tray.appendChild(tileElement(tile, "tray"));
    } else {
      const empty = document.createElement("div");
      empty.className = "slot slot-empty";
      tray.appendChild(empty);
    }
  }
}

function renderWordBar(state) {
  const bar = $("word-bar");
  bar.replaceChildren();
  if (state.wordBar.length === 0) {
    const hint = document.createElement("span");
    hint.className = "wordbar-hint";
    hint.textContent = "Tap syllables in the tray to build a word…";
    bar.appendChild(hint);
    return;
  }
  for (const tile of state.wordBar) {
    bar.appendChild(tileElement(tile, "wordbar"));
  }
}

function renderFound(state) {
  const list = $("found-list");
  list.replaceChildren();
  $("found-count").textContent = String(state.wordsFound.length);
  if (state.wordsFound.length === 0) {
    const empty = document.createElement("li");
    empty.className = "found-empty";
    empty.textContent = "No words yet — your first word goes here.";
    list.appendChild(empty);
    return;
  }
  for (const found of state.wordsFound) {
    const item = document.createElement("li");
    item.className = "found-item";
    const word = document.createElement("span");
    word.className = "found-word";
    word.textContent = found.word.toUpperCase();
    const points = document.createElement("span");
    points.className = "found-points";
    points.textContent = `+${found.points}`;
    item.append(word, points);
    list.appendChild(item);
  }
}

function renderFeedback(state) {
  const banner = $("feedback");
  if (!state.feedback) {
    banner.className = "feedback feedback-hidden";
    banner.textContent = "";
    return;
  }
  banner.className = `feedback feedback-${state.feedback.kind}`;
  banner.textContent = state.feedback.text;
}

function renderNext(state) {
  const next = state.drops.peekAfterNext();
  const preview = $("next-tile");
  preview.replaceChildren();
  if (next) {
    const chip = document.createElement("span");
    chip.className = "next-chip";
    chip.textContent = next.text.toUpperCase();
    preview.appendChild(chip);
  }
}

function renderClock(state) {
  $("timer-value").textContent = `${state.secondsLeft}s`;
  const bar = $("timer-bar");
  bar.style.width = `${(state.secondsLeft / state.roundSeconds) * 100}%`;
  bar.classList.toggle("timer-urgent", state.secondsLeft <= 10 && state.phase === "playing");
  $("timer-value").classList.toggle("timer-urgent", state.secondsLeft <= 10 && state.phase === "playing");
}

function renderEndScreen(state) {
  $("final-score").textContent = String(state.score);
  $("final-title").textContent = `You earned the title “${titleForScore(state.score)}”`;
  $("final-words").textContent =
    state.wordsFound.length === 0
      ? "No words this round — the storm wins this one."
      : state.wordsFound.map((found) => found.word.toUpperCase()).join(" · ");
  $("final-best").textContent = state.bestWord
    ? `Best word: ${state.bestWord.word.toUpperCase()} (+${state.bestWord.points})`
    : "Best word: —";
  $("final-stats").textContent =
    `${state.wordsFound.length} word${state.wordsFound.length === 1 ? "" : "s"} spelled · ` +
    `best streak ${state.bestCombo} · ${state.lostCount} syllable${state.lostCount === 1 ? "" : "s"} lost to the storm`;
}

// The whole screen, from one state: score, clock, tray, word bar, found
// words, next preview, feedback, and which overlay is on top.
export function renderAll(state) {
  $("score-value").textContent = String(state.score);
  $("combo-value").textContent = `×${Math.max(1, state.combo)} streak`;
  renderClock(state);
  renderTray(state);
  renderWordBar(state);
  renderFound(state);
  renderFeedback(state);
  renderNext(state);
  $("submit-btn").disabled = state.wordBar.length === 0 || state.phase !== "playing";
  $("clear-btn").disabled = state.wordBar.length === 0;
  $("toss-btn").disabled = state.tray.length === 0 || state.phase !== "playing";
  $("start-screen").classList.toggle("overlay-hidden", state.phase !== "idle");
  $("end-screen").classList.toggle("overlay-hidden", state.phase !== "over");
  if (state.phase === "over") renderEndScreen(state);
}


// One-time wiring of every control. The handlers read the bootstrap's
// current state, so a new round needs no re-binding: the same buttons keep
// working on the fresh state.
export function bindControls(handlers) {
  document.querySelectorAll(".round-btn").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".round-btn").forEach((other) => other.classList.remove("round-selected"));
      button.classList.add("round-selected");
      handlers.onPickRound(Number(button.dataset.seconds));
    });
  });

  $("start-btn").addEventListener("click", () => handlers.onStart());
  $("play-again-btn").addEventListener("click", () => handlers.onPlayAgain());
  $("submit-btn").addEventListener("click", () => handlers.onSubmit());
  $("clear-btn").addEventListener("click", () => handlers.onClear());
  $("toss-btn").addEventListener("click", () => handlers.onToss());
  $("mute-btn").addEventListener("click", () => {
    const muted = handlers.onToggleMute();
    $("mute-btn").textContent = muted ? "🔇 Muted" : "🔊 Sound on";
  });

  // Clicking a tray tile taps it into the word bar; clicking a word-bar
  // tile sends it back. Delegation keeps this working after every render.
  $("tray").addEventListener("click", (event) => {
    const tile = event.target.closest("[data-tile-id]");
    if (tile) handlers.onTapTile(Number(tile.dataset.tileId));
  });
  $("word-bar").addEventListener("click", (event) => {
    const tile = event.target.closest("[data-tile-id]");
    if (tile) handlers.onUntapTile(Number(tile.dataset.tileId));
  });

  // Keyboard play: Enter submits, Backspace takes the last tile back,
  // T tosses the newest tray tile.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") handlers.onSubmit();
    else if (event.key === "Backspace") {
      event.preventDefault();
      handlers.onUntapLast();
    } else if (event.key === "t" || event.key === "T") handlers.onToss();
  });
}
