// New era handcrafted per-mode rules file (rewrite batch 19, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "brick-kiln-clamp",
  "name": "🧱 Brick Kiln Clamp",
  "desc": "Stack green bricks, light the clamp, watch the smoke change colour. Fog, slow deer, collect 12.",
  "family": "brick-kiln-clamp",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 0.85,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "fog": [
      13351334,
      6,
      32
    ]
  },
  "rules": {
    "objective": "Collect bones in the brick-kiln-clamp arena while 6 deer defend the meadow and the special system below keeps changing the route. Stack green bricks, light the clamp, watch the smoke change colour. Fog, slow deer, collect 12.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D brick clamp in fog with stacked green bricks, turf covering and smoke vents stands in the three.js meadow. 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "A clamp kiln is its own fuel stack: green bricks are piled with coal between courses, sealed with turf, and the fire creeps through over days while smoke colour reports the burn. Every ten seconds the clamp watcher reads the vents: stand in a vent ring and your dash returns while slow deer loom in the fog. Wander the clamp chasing bones and the hot core breathes through the cracks. Twelve bones, watch the smoke.",
    "phases": [
      "stack: green bricks and coal",
      "seal: turf over the clamp",
      "burn: vent rings in fog"
    ],
    "props": [
      "brick clamp stack",
      "turf sealing layer",
      "smoke vents",
      "barrows of green bricks"
    ]
  },
  "system": {
    "kind": "brick-kiln-clamp",
    "interval": 10,
    "label": "🧱 Brick Kiln Clamp"
  }
};
