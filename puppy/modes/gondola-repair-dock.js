// New era handcrafted per-mode rules file (rewrite batch 35, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "gondola-repair-dock",
  "name": "🛶 Gondola Repair Dock",
  "desc": "The herd has claimed the gondola repair dock and the black lacquer hull is now a deer throne. Collect 15 bones while 8 deer charge past the velvet seat cushion.",
  "family": "gondola-repair-dock",
  "params": {
    "deer": 8,
    "hearts": 6,
    "bonesToWin": 15,
    "boneCount": 5,
    "dashCd": 1.35,
    "playerSpeed": 1.1,
    "deerSpeed": 0.9,
    "chargeEvery": 1,
    "chargeSpeed": 0.95,
    "telegraph": 1,
    "invuln": 2.3,
    "night": true
  },
  "rules": {
    "objective": "Collect 15 bones in the gondola-repair-dock arena while 8 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the gondola repair dock and the black lacquer hull is now a deer throne. Collect 15 bones while 8 deer charge past the velvet seat cushion.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D gondola repair dock at night: a black lacquer hull on trestles, velvet seat cushions, varnish pots and canal water lapping the dock edge. 5 bones on the field, dash cooldown 1.35 seconds and deer charge telegraph 1 seconds.",
    "special": "Varnish coat: every ten seconds a fresh varnish coat needs its edge feathered before it skins over, stand in a trestle ring to feather it and your dash returns while the herd calms. Fifteen bones, six hearts, night on the canal.",
    "phases": [
      "hull sanded",
      "coat feathered",
      "lacquer shining"
    ],
    "props": [
      "lacquer hull",
      "trestles",
      "velvet cushions",
      "varnish pots"
    ]
  },
  "system": {
    "kind": "gondola-repair-dock",
    "interval": 10,
    "label": "🛶 Gondola Repair Dock"
  }
};
