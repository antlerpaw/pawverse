# Harvesting / breakable world - observations

Checked 2026-12-27. Sources:
- https://fortnite.fandom.com/wiki/Materials_(Battle_Royale)
- https://fortnite.fandom.com/wiki/Building

## What Fortnite does (observed)

- Three materials: wood, stone/brick, metal. Cap 500 each in standard
  playlists. Chests, supply drops and llamas also drop mats.
- Almost the whole world is destructible and every object has a preset
  material: wood from trees, wooden house walls, furniture (tables,
  beds, chairs), boxes, pallets, barricades, bushes, fences; brick
  from rocks, rubble piles, brick/stone walls; metal from cars,
  shipping containers, metal roofs/walls, telephone poles, barrels.
- Pickaxe: 20 dmg to players, 50 structure dmg to world objects,
  75 to player-built pieces. Only world objects give mats - harvesting
  an enemy build gives nothing. Guns damage/destroy objects and builds
  but give no materials.
- Weak point: after hits a blue circle appears on the object and moves;
  hitting it doubles damage AND yield for that swing. Efficient farming
  = chain weak points, farm while looting a building (furniture inside),
  pallets/crates are fast wood, cars are the standard metal source,
  big rocks beat small rocks for brick.
- Built piece HP: wood 150 (fastest build), brick 400, metal 600
  (slowest). Piece cost 10 mats, edits free, repair by damage share.
- Feedback: object shakes/flashes per hit, debris flies, final hit
  breaks it apart with a bonus; HUD mat counters tick up per swing.

## Pawverse implementation (2026-12-27)

`registerBreakable(mesh,x,z,{kind,mat,hp,yield,r,label})` in
`modes/battle-royale-3d.js`. Registered breakables:
- wood: trees, furniture (counter/table/shelf/sofa/crate/bed/desk),
  crates, fences
- brick: houses, district buildings (whole building incl. colliders and
  floor platforms), tower blocks, shops, garages, rocks, rubble,
  salt crystals
- metal: cars, containers, barrels, lamps
- every POI district scatters crates/barrels/rubble, so all three mats
  farm on the spot; material yard + `?demo=breakable` near Paw Plaza.
- Pickaxe PICK/H = 50 dmg + yield, weak point ◎ tap = x2 dmg and yield,
  final-hit bonus +10, cap 500. Guns damage breakables, no mats.
- Feedback: shake, debris particles in material color, prompt shows
  target/HP. Destroy UI (2026-12-27): floating damage numbers projected
  from the hit (-50 pickaxe, -100 yellow crit on weak point, shield hits
  blue, elim red), +N material popups in material color flying to the
  HUD counter (counter pulses), hitmarker at crosshair (yellow on crit),
  target HP bar under crosshair with name/material/HP, segmented fill,
  white ghost bar lagging behind damage, red under 30% HP, shake per hit.
  Same numbers/bar for gun damage to builds and breakables (no mats).
  Playtest: ?demo=destroy auto-harvests at the material yard.
- Broken objects lose mesh, colliders and platforms (no invisible walls).

Gaps vs Fortnite: per-wall-piece destruction inside a building (we break
whole building/furniture pieces), flammable wood/fire spread, mat drops
on ground at cap, harvest noise attracting bots, pallet-tier yields.
