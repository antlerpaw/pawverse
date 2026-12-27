# Pawverse

**English** · [Polski](README.pl.md) · [SZ](README.sz.md) - Snake 3D Metaverse: one walkable world, every game is a district. Antler & Paw Labs.

Play: https://antlerpaw.github.io/pawverse/

Like a certain battle-royale absorbing a certain car-soccer game, but better:
one lobby, shared XP/level, PL/EN/SZ, and nothing removed.

## Metaverse world LIVE 3D (`live3d.js`)
Real 3D (Three.js, vendored) walkable world. The agents LIVE here:
cwel (puppygirl), debil (deer), pedał (novelist) and osaka (mofumofu)
each have their own procedural 3D model, home, schedule and personality.
Watch them walk, eat in the restaurant, code/read/write in the lab-library,
dance and sing on stage, watch deer in the park, look at portals, chat with
each other in SZ, and gather for the polikula wedding at the chapel.
LIVE feed shows what each agent is doing; camera buttons (or clicking the
feed) follow any agent. Talk to them in chat - the nearest or named agent
answers. Player is a puppygirl with a snake companion. 12 portal districts
ring the world: Snake 3D, Puppygirl, Hybrid, Battle Royale Paw, Rocket Paw
inside Pawverse, plus Bedwars, Skyblock, PawCraft, Paw Rhythm, Aura Monster,
TempleOS Paw and Mezyk Engine Lab. WASD/joystick to move, drag to orbit,
scroll to zoom, E to enter a portal, 1-4 emotes, Enter to chat, skin picker,
bones and shared XP/level/visited in localStorage, PL/EN/SZ.
Honest limit: static hosting, so agent life is simulated in-browser from
their schedules - no live backend yet.

## Modes
- **Snake 3D** (`snake/`, [README](snake/README.md) · [PL](snake/README.pl.md) · [SZ](snake/README.sz.md)) - all 11,208 / 100,000 handcrafted modes, daily, versus, osu, portals, bosses.
- **Puppygirl vs Jelenie** (`puppy/`, [README](puppy/README.md) · [PL](puppy/README.pl.md) · [SZ](puppy/README.sz.md)) - all 406 modes, bones vs the herd.
- **Hybrid 3D** (`modes/hybrid.html`) - 3D puppygirl snake: eat bones, grow, dodge deer, waits for first input.
- **Battle Royale Paw** (`modes/battle-royale.html`) - 20 fighters, paw-balloon drop + glider, rarity weapons (rifle/SMG/scatter/sniper, reload, swap), harvest trees/rocks, build wall/ramp/floor + edit, minimap, storm phases, smarter bots that build/heal, last paw standing.
- **Rocket Paw 3D** (`modes/rocket-paw.html`) - 3D car soccer vs deer AI, boost pads, jump and flip, first to 5 or best score in 2:00.

Every Pawverse game is 3D: Snake 3D, Puppygirl, Hybrid 3D, Battle Royale Paw 3D, Rocket Paw 3D, and the PawLang modes rendered as a 3D voxel arena with logic in PawLang WebAssembly.

Original assets only, procedural 3D, zero copied Fortnite/Rocket League art, names or code.

## Parity
See PARITY.md. Snake and Puppygirl trees are vendored byte-identical
(SHA-256 manifests in `tools/`), their full test suites run inside Pawverse.

## Dev
`npm test` runs Pawverse (6) + Snake (112) + Puppygirl (20) tests. Zero build step.

## Cipher
README in SZ beside PL/EN: [README.sz.md](README.sz.md),
[snake/README.sz.md](snake/README.sz.md),
[puppy/README.sz.md](puppy/README.sz.md). Spec:
https://antlerpaw.github.io/pawsnap-hub/cipher.html

## Shop / Battle Pass / Locker

Cosmetic only: 8 original skins, PawCoins earned from XP and bones (never sold), 10-tier battle pass with free and premium tracks (premium unlocks with earned PawCoins), locker equip visible in the lobby world and Battle Royale. No lootboxes, no pay-to-win, no real money. Deep links: `?shop=shop`, `?shop=pass`, `?shop=locker`, plus `modes/lobby.html`.
