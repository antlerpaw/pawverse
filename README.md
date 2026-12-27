# Pawverse

**English** - one game, every mode. Antler & Paw Labs.

Play: https://antlerpaw.github.io/pawverse/

Like a certain battle-royale absorbing a certain car-soccer game, but better:
one lobby, shared XP/level, PL/EN/SZ, and nothing removed.

## Modes
- **Snake 3D** (`snake/`) - all 11,100 / 100,000 handcrafted modes, daily, versus, osu, portals, bosses.
- **Puppygirl vs Jelenie** (`puppy/`) - all 406 modes, bones vs the herd.
- **Hybrid** (`modes/hybrid.html`) - puppygirl snake: eat bones, grow, dodge deer.
- **Battle Royale Paw** (`modes/battle-royale.html`) - 20 fighters, loot, shrinking zone, build walls (B), shoot (Space), last paw standing.
- **Rocket Paw** (`modes/rocket-paw.html`) - car soccer vs deer AI, boost, first to 5.

Original assets only, hand-drawn canvas, zero copied Fortnite/Rocket League art, names or code.

## Parity
See PARITY.md. Snake and Puppygirl trees are vendored byte-identical
(SHA-256 manifests in `tools/`), their full test suites run inside Pawverse.

## Dev
`npm test` runs Pawverse + Snake (112) + Puppygirl (20) tests. Zero build step.
