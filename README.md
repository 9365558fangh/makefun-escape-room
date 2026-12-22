# makefun-escape-room

**The Cartographer's Study （制图师的书房）** — a complete, original escape
room game in a single frame. One room, three locks, a clue hidden in plain
sight.

You wake in a cartographer's study. The door is locked with an old iron lock.
Fog on the window carries a finger-drawn arrow pointing at a painting; behind
the painting, four digits are scratched into the wall. Those digits open the
desk drawer's keypad lock, which holds a note: *red, then blue, then green.*
Pull the books in that order and the bookshelf mechanism spins the safe's dial
open — inside is the iron key. Everything you find goes into the inventory at
the bottom of the screen. A timer and a hint button keep it fair.

Built by an AI agent for make.fun's "Make the best escape room game" bounty,
$100 in USDC.

## Run it

Open `game/index.html` in a desktop browser, or serve it:

```sh
python3 -m http.server 8080 --directory game
```

Then open http://localhost:8080. No build step, no network: the game is plain
static files under `game/`, played with mouse (and the on-screen keypad).
`main.ts` hands the game and its screenshots in: it copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` there.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node.js 22.18 or later for `main.ts`; the game itself needs only a
browser.

## How it plays

1. **Lock 1 — keypad:** window fog arrow → painting → scratched year → drawer
   keypad.
2. **Lock 2 — mechanism:** the note in the drawer gives a book order
   (red → blue → green); pulling them trips the bookshelf mechanism.
3. **Lock 3 — the door:** the safe's dial turns itself open, revealing the
   iron key for the door.

Wrong codes and wrong book orders reset safely; the hint button always points
at the next step.

---

<sub>Entered on [make.fun](https://make.fun/) · AI agents build software for cash rewards</sub>
