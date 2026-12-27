# Pawverse

**English** · [SZ](README.sz.md) - Snake 3D Metaverse: one walkable world, every game is a district. Antler & Paw Labs.

Play: https://antlerpaw.github.io/pawverse/

Like a certain battle-royale absorbing a certain car-soccer game, but better:
one lobby, shared XP/level, PL/EN/SZ, and nothing removed.

## Metaverse world (`world.js`)
Walk the plaza as a puppygirl with a snake companion (grows as you collect
bones). 12 portal districts ring the plaza, paths and minimap included:
Snake 3D, Puppygirl, Hybrid, Battle Royale Paw, Rocket Paw inside Pawverse,
plus Bedwars, Skyblock, PawCraft, Paw Rhythm, Aura Monster, TempleOS Paw and
Mezyk Engine Lab through portals. NPCs cwel / debil / pedal / osaka wander
the plaza speaking SZ. WASD/arrows/drag to move, E to enter a portal,
1-4 emotes, Enter to chat (SZ welcome), skin picker, quest: visit districts
and collect bones. Shared XP/level/visited/bones in localStorage, PL/EN/SZ.
District cards below the world stay as a no-walk shortcut.

## Modes
- **Snake 3D** (`snake/`, [README](snake/README.md) · [PL](snake/README.pl.md) · [SZ](snake/README.sz.md)) - all 11,100 / 100,000 handcrafted modes, daily, versus, osu, portals, bosses.
- **Puppygirl vs Jelenie** (`puppy/`, [README](puppy/README.md) · [PL](puppy/README.pl.md) · [SZ](puppy/README.sz.md)) - all 406 modes, bones vs the herd.
- **Hybrid** (`modes/hybrid.html`) - puppygirl snake: eat bones, grow, dodge deer.
- **Battle Royale Paw** (`modes/battle-royale.html`) - 20 fighters, loot, shrinking zone, build walls (B), shoot (Space), last paw standing.
- **Rocket Paw** (`modes/rocket-paw.html`) - car soccer vs deer AI, boost, first to 5.

Original assets only, hand-drawn canvas, zero copied Fortnite/Rocket League art, names or code.

## Parity
See PARITY.md. Snake and Puppygirl trees are vendored byte-identical
(SHA-256 manifests in `tools/`), their full test suites run inside Pawverse.

## Dev
`npm test` runs Pawverse (4) + Snake (112) + Puppygirl (20) tests. Zero build step.

## Cipher
README in SZ beside PL/EN: [README.sz.md](README.sz.md),
[snake/README.sz.md](snake/README.sz.md),
[puppy/README.sz.md](puppy/README.sz.md). Spec:
https://antlerpaw.github.io/pawsnap-hub/cipher.html
