# Pawverse BR parity spec (mechanics only, original assets/names)

Goal: 1:1 mechanics clone feel, zero copied Fortnite art/text/code/names. Cosmetics only, no real money, no lootboxes, no pay-to-win (DAO rule).

## Sources checked 2026-12-27
- Fortnite Wiki Building: https://fortnite.fandom.com/wiki/Building
- Fortnite Wiki Battle Pass: https://fortnite.fandom.com/wiki/Battle_Pass
- Building guide summary: https://games.gg/fortnite/guides/fortnite-building-guide/

## Harvesting
- Pickaxe: 20 player dmg, 50 structure dmg to world objects, 75 to player builds.
- Weak point: circle appears on object after hits, moves; hitting it doubles damage and yield. Pawverse: tap the ◎ weak point on phone, PICK = normal swing.
- Wood: trees, furniture, pallets. Brick/stone: rocks, rubble, stone walls. Metal: cars, containers, metal roofs/poles.
- Materials cap 500 each in BR (150 pieces total). Chests/drops also give mats.
- Pawverse slice: tree=wood, rock=brick, paw-car/container=metal, cap 500, weak x2, final bonus +10. DONE.
- Breakable world 2026-12-27: houses/buildings/towers/shops/garages=brick, furniture/crates/fences=wood, barrels/lamps=metal, rubble=brick; POI scatter props; guns damage breakables with no mats; shake+debris+HP banner. Notes: docs/fortnite-reference/HARVESTING.md, demo ?demo=breakable.

## Building
- Pieces: wall, floor, stairs/ramp, roof/cone. Each costs 10 of selected material. Edit and reset are free. Repair costs by damage share. No upgrading in BR.
- Health/build speed: wood 150 fast, brick/stone 400 mid, metal 600 slow. Pieces start weak, grow to full HP while building.
- Edit grids: wall/floor 3x3 tiles (window/door), stairs direction, roof 2x2 corners. Only own/team builds editable.
- Pawverse slice: wall/ramp/floor, cost 10, HP 150/400/600, build-time growth, free edit window + free reset. Done 2026-12-27: roof/cone piece, 3x3 tile editor (wall/floor real tiles, free reset), repair by damage share. TODO: grid snapping/support rules, turbo build.

## Lobby / Locker / Modes
- Lobby: character stage, level/XP, party slots, mode select (BR, Zero Build, Reload-style, Creative), Play, tabs Play/Locker/Shop/Pass/Quests/Career.
- Locker: outfit, back bling, pickaxe, glider, emote, wrap; presets; rarity colors.
- Pawverse slice: modes/lobby.html stage, mode cards, locker skin equip saved, quests. TODO: party, emotes, presets, career stats sync.

## Item Shop
- Daily rotation, featured + daily sections, bundles, rarity, cosmetic only, currency, owned state, refresh timer. No gameplay advantage.
- Pawverse slice: seeded daily rotation, Paw Coins earned in game only, buy/equip, no real money. TODO: bundles, gifting (needs accounts, human decision).

## Battle Pass
- 100 levels full season (50 mini), flat 80,000 XP/level in Fortnite, free track select rewards + premium track, bonus styles past 100, quests give XP in any mode.
- Pawverse slice: free track only, 100 tiers, scaled 200 Pawverse XP/tier, reward every 5 tiers, claim to locker. Premium = no sale without human payments/tax/age decision. TODO: quests tab XP, bonus styles.

## Storm / Loot / Rarity
- Storm phases: wait, shrink to new circle, damage rises per phase; minimap circle + timer.
- Rarity: Common grey, Uncommon green, Rare blue, Epic purple, Legendary orange, Mythic gold; higher rarity = more damage / better stats.
- Loot: floor loot, chests, supply drops, llamas; shield/health, ammo types, heals over time.
- Pawverse: storm shrink + timer + minimap, rarity weapons, chests. Done 2026-12-27: supply drop (balloon crate, beacon, minimap, legendary+mats+shield). TODO: phase table/dps ramp, ammo types, uncommon/mythic, reboot, vehicles, ziplines, augments.

## Gap list (honest, not 1:1 yet)
Online multiplayer/accounts, 100 players, full map/POIs, mantling/climbing/sliding physics parity, vehicles, reboot vans, NPCs, quests system, ranked, replay, anti-cheat. Each needs DAO slice + phone playtest.

Item shop 2026-12-27: FEATURED + DAILY layout, daily rotation timer, rarity colors, live rotating 3D skin preview (original procedural puppygirl, floppy ears/collar/bone tag), earned PawCoins only.
