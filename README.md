[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/ddd121982/makefun-lantern-duel-cards/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/ddd121982/makefun-lantern-duel-cards/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# Lantern Duel: Every Card You Win Lights the Next One — 60 Cards, 5 Suits, 5 Life-Stealing Wardens, PAR 9

Entry for the make.fun bounty [Make the best card game](https://make.fun/bounty/best-card-game-20261218-0000).

A trick-taking duel against the Warden of the Tide, both at 30 life.
Systems that interlock:

- **Lantern oil** — win a trick with an even card to gain 1 oil (max 5);
  each oil adds +1 power to every card you play, and losing a trick
  spills 1 oil. A streak literally makes you stronger.
- **Tide clock** — the trump suit (+6 power, glowing cards) rotates
  every 3 tricks, so saved trump cards expire on a visible schedule.
- **Wardens** — the five 12s steal 2 life back when they win a trick.
- **Damage margin** — the winner burns the power margin (max 8) off
  the loser's life, so overkill is waste and close wins are efficient.
- **PAR ranks** — win in ≤9 tricks for S, ≤12 for A, ≤16 for B.
- Warden AI hoards its 12s, dumps weak cards while dim, and swings
  hard once its own oil is high. Click or press 1–5.

## Run

Open `game/index.html` in a desktop browser, or:

```bash
node serve.ts   # then http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # dossier check
```
