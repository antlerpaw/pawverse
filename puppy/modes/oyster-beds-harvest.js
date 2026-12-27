// New era handcrafted per-mode rules file (rewrite batch 27, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "oyster-beds-harvest",
  "name": "🦪 Oyster Beds Harvest",
  "desc": "Low tide exposes the racks as mist rolls in over the oyster beds. Collect 16 bones through the fog before they expire after 10 seconds.",
  "family": "oyster-beds-harvest",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.2,
    "playerSpeed": 1.05,
    "deerSpeed": 0.95,
    "chargeEvery": 0.95,
    "chargeSpeed": 1,
    "telegraph": 0.95,
    "invuln": 2.1,
    "goldenValue": 3,
    "goldenChance": 0,
    "boneLifetime": 10,
    "fog": [
      11057328,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect bones in the oyster-beds-harvest arena while 7 deer defend the meadow and the special system below keeps changing the route. Low tide exposes the racks as mist rolls in over the oyster beds. Collect 16 bones through the fog before they expire after 10 seconds.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D oyster beds at low tide: trestle racks in rows, shell piles, a punt on the mud and mist over the channels. 7 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.95 seconds, fog, bones expire in 10 seconds.",
    "special": "Turn the bags: every ten seconds the mist thickens and gulls cry over the racks, stand in a rack ring to turn the oyster bags and your dash returns. Sixteen bones through fog, expiring in ten seconds.",
    "phases": [
      "mist thickening",
      "gulls crying",
      "bags turned"
    ],
    "props": [
      "trestle racks",
      "shell piles",
      "mud punt",
      "tide channels"
    ]
  },
  "system": {
    "kind": "oyster-beds-harvest",
    "interval": 10,
    "label": "🦪 Oyster Beds Harvest"
  }
};
