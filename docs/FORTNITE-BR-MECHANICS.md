# Battle Royale mechanics - research notes (own words)

Sources read on Fortnite Fandom before adding: Battle Royale, Storm, Loot,
Weapons, Building, Materials, Vehicles, Reboot Van, Zero Build. Notes are
paraphrased observations, not copied wiki text. Check the wiki again before
adding a mechanic.

## Observations
- Storm: timed phases. First a wait, then the wall shrinks to a smaller
  circle whose centre is offset inside the old one, so rotation direction
  matters. Damage per second grows every phase (1 early, double digits late),
  which forces endgame fights instead of camping outside.
- Health: 100 HP + up to 100 shield. Shield absorbs first. Healing splits:
  small items cap lower, big items restore more but take longer.
- Zero Build: no building at all, compensated with a regenerating overshield
  (50) that refills after a few seconds without taking damage, plus more
  movement tools. Building players get cover; zero-build players get buffer.
- Loot rarity ladder: Common, Uncommon, Rare, Epic, Legendary, Mythic.
  Higher rarity = more damage / better stats, rarer spawns. Chests and
  supply drops skew high; floor loot skews low; Mythic is boss/drop tier.
- Building: harvest wood/brick/metal from breakable props, each piece costs
  10 materials, cap 500 per material. Wall/ramp/floor/roof, editing opens
  windows/doors, pieces have HP by material and build up over time.
- Squads: duos/trios/squads share the match. A knocked player is downed
  (DBNO): crawls, bleeds out on a timer, a teammate revives by standing
  close for a few seconds, back at low HP. Fully eliminated teammates drop
  a reboot card; carrying it to a reboot van brings them back by glider.
  Solo has no DBNO - death is final.
- Vehicles: drivable cars around POIs, fast rotation, fuel limits range,
  ramming damages players and builds. Exiting leaves the car in the world.
- Drop: battle bus route across the island, jump when you want, glider
  deploys low, landing spot choice (hot POI vs quiet edge) is the first
  real decision of the match.
- Supply drops fall by balloon inside the zone with a visible beacon,
  containing high-rarity loot; contesting them is a risk/reward event.

## Implemented in Pawverse BR
Storm phases with offset next circle + growing dps, rarity ladder to Mythic,
Zero Build overshield (`?build=zero`), squad teammates (`?party=2..4`) with
DBNO/revive/reboot card + reboot vans, drivable paw-cars with fuel (E),
bus + glider, supply drops, harvest/build/edit/repair.
Demo: `battle-royale.html?demo=mech&party=4`

## Gaps
Online multiplayer (bots stand in), reboot card pickup timer, vehicle
build-ramming, heal item cast times, mythic boss POI, ranked points.
