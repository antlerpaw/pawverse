// New era handcrafted per-mode rules file (rewrite batch 44, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "juniper-smokehouse",
  "name": "🌲 Juniper Smokehouse",
  "desc": "Juniper smoke hides the juniper smokehouse herd until the charge begins. Collect 16 bones while 7 deer charge past the smoke curing rack.",
  "family": "juniper-smokehouse",
  "params": {
    "deer": 7,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.2,
    "playerSpeed": 1.02,
    "deerSpeed": 0.94,
    "chargeEvery": 0.9,
    "chargeSpeed": 1,
    "telegraph": 0.94,
    "invuln": 2.1,
    "goldenChance": 0.35,
    "goldenValue": 2
},
  "rules": {
  "objective": "Collect 16 bones in the juniper-smokehouse arena while 7 deer defend the meadow and the special system below keeps changing the route. Juniper smoke hides the juniper smokehouse herd until the charge begins. Collect 16 bones while 7 deer charge past the smoke curing rack.",
  "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D juniper smokehouse: a timber smokehouse with a stone firebox, juniper branch bundles, hanging curing racks and a smoke vent chimney. 7 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.94 seconds.",
  "special": "Juniper smoke curtain: every nine seconds juniper smoke rolls off the curing racks and the herd charges out of the haze unseen, stand in a rack ring to hang the last branch, the smoke thins to a blue veil, your dash returns and the racks cure on. Sixteen bones, eight hearts, golden bones worth two in the smoke.",
  "phases": [
    "smoke rolling",
    "branch hung",
    "haze thinning"
  ],
  "props": [
    "smokehouse",
    "firebox",
    "juniper bundles",
    "curing racks"
  ]
},
  "system": {
    "kind": "juniper-smokehouse",
    "interval": 9,
    "label": "🌲 Juniper Smokehouse"
  }
};
