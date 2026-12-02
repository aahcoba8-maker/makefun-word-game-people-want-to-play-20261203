# Syllable Storm — Build a Word Game People Want to Play

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/aahcoba8-maker/makefun-word-game-people-want-to-play-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/aahcoba8-maker/makefun-word-game-people-want-to-play-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Syllable Storm** is a small, complete, original word game that runs in a
desktop browser with no install and no network. Syllables rain from a storm
cloud into a 7-slot tray — tap them in order to build a real English word,
submit it, and score before the 60-second clock runs out.

## The twist

You never get letters — only syllables, and they rain down whether you are
ready or not. Every falling piece belongs to a real word from the game's own
171-word bank, so a word is always buildable; the skill is sorting the mixed
pieces by ear and by eye, chaining words for a streak bonus, and tossing a
stuck syllable away (−5 pts) before the tray fills up.

## How to play

1. Syllables rain into your tray, one word's pieces at a time, mixed up.
2. Tap tray tiles in order to build a real word in the word bar.
3. **SUBMIT** — a real word clears its tiles and scores 10 points per letter,
   plus a streak bonus for words in a row. A wrong guess keeps the tiles and
   breaks the streak.
4. **TOSS** drops the newest tray tile for −5 points when you are stuck.
   A full tray means the next falling syllable is lost to the storm.

Mouse or keyboard: click tiles to build, **Enter** submits, **Backspace**
takes the last tile back, **T** tosses. Sound is made with the Web Audio API
— no sound files. Pick a **60s standard** round or a **20s quick** round on
the start screen.

## Play it

Serve `game/` with any static server and open `game/index.html`, or run
`node serve.ts` from the kit starter pattern. Everything the game loads is a
file under `game/` — no network requests, no libraries.

## Files

| File | Job |
| --- | --- |
| `game/index.html` | Page shell: board, how-to-play screen, end-of-round screen |
| `game/styles.css` | The storm look: indigo sky, amber tiles, teal success |
| `game/words.js` | The 171-word bank, each word split into its syllables |
| `game/drops.js` | The rain: one word's syllables at a time, speeding up |
| `game/game.js` | Rules and score: submit, toss, combo, timer, titles |
| `game/ui.js` | Render and input: tiles, feedback, found words, overlays |
| `game/audio.js` | Web Audio bleeps: tap, drop, word, miss, tick, end |
| `game/bootstrap.js` | Entry point: wires controls, runs the rain and the clock |
| `main.ts` | Hand-in: copies `game/` + `screenshots/`, writes `dossier.json` |
| `vendor/makefun-game.ts` | The make.fun dossier library, unchanged from the kit |

## License

MIT — see [LICENSE](LICENSE).
