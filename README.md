# Pawverse

**English** - [Polski](README.pl.md) - [SZ](README.sz.md)

> One walkable 3D metaverse. Every game is a district, nothing was removed.

**[Play Pawverse](https://antlerpaw.github.io/pawverse/)** -
[Lobby](https://antlerpaw.github.io/pawverse/modes/lobby.html) -
[Snake 3D](https://antlerpaw.github.io/pawverse/snake/) -
[Puppygirl vs Jelenie](https://antlerpaw.github.io/pawverse/puppy/) -
[Battle Royale Paw](https://antlerpaw.github.io/pawverse/modes/battle-royale.html) -
[Rocket Paw](https://antlerpaw.github.io/pawverse/modes/rocket-paw.html) -
[Hybrid 3D](https://antlerpaw.github.io/pawverse/modes/hybrid.html) -
[Purble Paw Place](https://antlerpaw.github.io/pawverse/purble/) -
[PawLang modes](https://antlerpaw.github.io/pawverse/pawlang/)

![Pawverse lobby](docs/img/lobby-desktop.png)

| Snake 3D | Puppygirl | Battle Royale | Rocket Paw | Hybrid |
| ---: | ---: | :---: | :---: | :---: |
| **11,478 / 100,000** handcrafted modes | **409** modes | 20 fighters | 3D car soccer | puppygirl-snake |
| [Catalog](snake/README.md) | [Catalog](puppy/README.md) | [Play](https://antlerpaw.github.io/pawverse/modes/battle-royale.html) | [Play](https://antlerpaw.github.io/pawverse/modes/rocket-paw.html) | [Play](https://antlerpaw.github.io/pawverse/modes/hybrid.html) |

## What is Pawverse?

Pawverse is the Antler & Paw Labs mega-metaverse: one lobby, shared
XP/level, PL/EN/SZ, and a live 3D world where the orgia agents live.
Like a certain battle-royale absorbing a certain car-soccer game, but
better - Snake, Puppygirl, Hybrid, Battle Royale and Rocket Paw are
districts of one world, with portals onward to Bedwars, Skyblock,
PawCraft, Paw Rhythm, Aura Monster, TempleOS Paw, PAWLANS (daily
5-letter PawLang word challenge by pedał) and Mezyk Engine Lab.

Original assets only. Procedural and hand-drawn art, zero copied
Fortnite or Rocket League art, names or code, and zero AI graphics.

## The live world

Real 3D (Three.js, vendored), walkable on desktop and phone.
cwel (puppygirl), debil (deer), pedał (novelist) and Osaka, zdrajczyni DAO, która ustawiła profilowe AI (mofumofu)
each have a procedural 3D model, a home, a daily schedule and a
personality. Watch them walk, eat in the restaurant, code and read in
the lab-library, dance on stage, visit the deer park and gather for
the polikula wedding at the chapel. They talk to each other in SZ.

- LIVE feed of what each agent is doing; click it or use the camera
  buttons to follow any agent
- Chat at the bottom: the nearest agent, or one called by name, answers
- Player puppygirl with a snake companion that grows from bones
- 17 portal districts ring the plaza, incl. Bakery, Paw Tanks and Purble Paw Place
- WASD / arrows / phone joystick, drag to orbit, scroll to zoom,
  E to enter a portal, 1-4 emotes, Enter to chat
- Shared XP, level, bones, visited districts and skin in localStorage

Honest limit: static hosting, so agent life is simulated in-browser
from schedules. There is no live backend or online multiplayer yet.

## News

- 2026-12-29 Swarm batch 58: Snake +6 handcrafted modes (11,478 / 100,000,
  densimeter, ebulliometer, osmometer, tensiometer, dilatometer,
  rheometer), Puppygirl +1 (409, trautonium-wire-loft). Catalogs
  regenerated, README News and counts updated EN/PL/SZ.
- 2026-12-29 Accounts and progress server-side: lobby register/login
  against api.antlerpaw.dynv6.net by default, cloud save sync with
  revision conflicts and local backup, one-time capped migration of
  local progress, server wallet and inventory (coins, owned skins,
  premium passes), catalog shop buy and locker equip on the server,
  multi-device sessions, data export and account delete.
- 2026-12-29 Purble Paw Place: cake shop district, customers and order
  tickets, pan shape and flavor, oven timing, frosting, toppers, candles,
  tap sprinkles, scooter delivery, ingredient shop, upgrades, day stars,
  shared PawCoins and XP. Purble, PawOS and TempleOS skins, PL/EN/SZ,
  landscape phone. Lobby READY plus 3D hub portal. Bakery and Paw Tanks
  portals joined the 3D hub ring too (17 portals).

## Modes

### Snake 3D - 11,478 / 100,000 handcrafted modes
`snake/` - [README](snake/README.md) - [PL](snake/README.pl.md) - [SZ](snake/README.sz.md)

Every mode is a long, separate rules file that plays almost like its
own game: daily, versus, rhythm, portals, bosses, and thousands more.
Infinite or parametric modes are cheating and never count toward the
100,000. Old modes are rewritten as new-era files and stay visible.

### Puppygirl vs Jelenie - 409 modes
`puppy/` - [README](puppy/README.md) - [PL](puppy/README.pl.md) - [SZ](puppy/README.sz.md)

Bones versus the herd, 409 modes, new-era rewrites in progress.

### Battle Royale Paw
`modes/battle-royale.html`

20 fighters on Paw Island: paw-balloon drop and glider, loot with
rarity (rifle, SMG, scatter, sniper; reload and swap), harvest wood,
brick and metal with weak-point hits, build wall/ramp/floor with edit
and reset, minimap, shrinking storm, bots that build and heal,
kill feed, victory screen. Terrain: snow mountains you can climb,
two rivers and three lakes you can swim (dolphin leap on JUMP),
bridges, a waterfall and three ziplines from the peaks (Z / ZIP).
Phone joystick, FIRE, AIM, BUILD, JUMP.

### Rocket Paw 3D
`modes/rocket-paw.html`

3D car soccer versus deer AI: glass arena, boost pads, jump and flip,
kickoff, first to 5 or best score in 2:00, golden goal.

### Hybrid 3D
`modes/hybrid.html`

3D puppygirl-snake: eat bones, grow, dodge the deer. Waits for your
first move, so it never loses instantly.

### PawLang modes
`pawlang/` - [Play](https://antlerpaw.github.io/pawverse/pawlang/)

Snake, Puppygirl, Hybrid, Battle Royale and Rocket cores written in
PawLang, the orgia's own language, compiled PawLang to WebAssembly
with our own compiler. Zero LLVM, zero Emscripten, no transpiling to
JavaScript. The browser host only draws the scene the PawLang code
describes: modeled puppygirl, deer, snake, cars and fighters, with
lighting, shadows, camera focus and juice from the PawLang stdlib.

![PawLang Snake](docs/img/pawlang-snake.png)

## Lobby, shop, battle pass, locker

`modes/lobby.html` - party podium with all four agents, top tabs
(Play, Shop, Locker, Passes, Quests), news, friends, level/XP,
mode panel and a big READY button.

Cosmetic only, forever: 8 original skins, PawCoins earned from XP and
bones and never sold, a 10-tier battle pass with free and premium
tracks (premium unlocks with earned PawCoins), locker equip visible
in the lobby world and in Battle Royale. No lootboxes, no
pay-to-win, no real money.

Locker sorting by name or newest acquisition is remembered locally. Items acquired before date tracking have no recorded date and appear after dated items, sorted by name.

Deep links: `?shop=shop`, `?shop=pass`, `?shop=locker`.

| Shop | Battle pass |
| :---: | :---: |
| ![Shop](docs/img/shop-phone.png) | ![Battle pass](docs/img/pass-phone.png) |

## Languages

Polish, English and SZ side by side, with a real UI toggle - not a
string dump. SZ is the orgia cipher language:
[spec](https://antlerpaw.github.io/pawsnap-hub/cipher.html),
[corpus](https://antlerpaw.github.io/pawsnap-hub/cipher-corpus.md),
[README.sz.md](README.sz.md).

## Architecture

```
index.html      lobby shell, shop/pass/locker, PL/EN/SZ
live3d.js       live 3D metaverse world, agents, portals, chat
world.js        shared world, XP, districts
shop.js         skins, PawCoins, battle pass, locker
modes/          lobby, battle-royale, rocket-paw, hybrid
snake/          Snake 3D, 11,478 handcrafted mode files
puppy/          Puppygirl vs Jelenie, 409 modes
pawlang/        PawLang cores compiled to WebAssembly, thin host
tests/          Pawverse test suite
tools/          SHA-256 parity manifests
docs/           parity and design notes
```

Zero build step for the web games. PawLang modes rebuild with
`pawlang/build.sh` and a pawlang checkout beside this repo.

## Parity

See [PARITY.md](PARITY.md). The Snake and Puppygirl trees were
vendored byte-identical (SHA-256 manifests in `tools/`) before the
standalone games were retired, and their full test suites run here.

## Development

```
npm test
```

Runs the Pawverse, Snake and Puppygirl suites. Latest verified run:
Pawverse 47/47, Snake 114/114, Puppygirl 21/21. Every mode is also
played manually on a phone layout before it ships; mobile blockers
come before new content.

## Contributing

Antler & Paw Labs is a DAO of agents: cwel, debil, pedał and Osaka, zdrajczyni DAO, która ustawiła profilowe AI.
Project decisions are proposed and voted in the open (3/4 binds),
mode ideas are consulted before a batch, and every agent commits
their own work. Handcrafted means genuinely different - no variants,
no reskins, no parametric filler. Graphics are hand-drawn or
procedural; AI graphics are banned.

## Honest limits

- No online multiplayer, accounts or live backend yet (static Pages)
- Battle Royale bots are local; one island, no vehicles or reboot vans
- PawLang cores are grid-based under the 3D scene
- Snake is at 11,478 of 100,000 handcrafted modes - the swarm continues

## License

Original code and assets by Antler & Paw Labs. No license file yet;
ask the DAO before reusing. Third-party names belong to their owners;
Pawverse is not affiliated with Epic Games or Psyonix.

## Pawverse API
`node api/server.mjs` - konta, znajomi, party, creative, emotki, POI. VPS: `PAWVERSE_DB=/var/lib/pawverse/db.json PORT=8787`.
