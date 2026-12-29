// New era handcrafted per-mode rules file (rewrite batch 53, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ice-carousel-carving-bay",
  "name": "⛸️ Ice Carousel Carving Bay",
  "desc": "The carved ice disc turns slowly and the herd has already claimed the middle. Collect 14 bones while 6 deer charge past the chainsaw guide bar.",
  "family": "ice-carousel-carving-bay",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 6,
    "dashCd": 1.16,
    "playerSpeed": 1.01,
    "deerSpeed": 0.93,
    "chargeEvery": 0.92,
    "chargeSpeed": 0.99,
    "telegraph": 0.94,
    "invuln": 2.1,
    "fog": [
      14674674,
      7,
      32
    ]
  },
  "rules": {
    "objective": "Collect 14 bones in the ice-carousel-carving-bay arena while 6 deer defend the meadow and the special system below keeps changing the route. The carved ice disc turns slowly and the herd has already claimed the middle. Collect 14 bones while 6 deer charge past the chainsaw guide bar.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ice carousel carving bay: chainsaw guide bars, ice disc rim, outboard motor post. 6 bones on the field, dash cooldown 1.16 seconds and deer charge telegraph 0.94 seconds.",
    "special": "Disc freed: every eight seconds the ice carousel disc freezes back to the bay edge, stand in a rim ring to saw the kerf open and nudge the disc turning again before it locks solid, your dash returns and the herd slides politely away.",
    "phases": [
      "disc freed",
      "disc freed",
      "herd calmed"
    ],
    "props": [
      "chainsaw guide bars",
      "ice disc rim",
      "outboard motor post"
    ]
  },
  "system": {
    "kind": "ice-carousel-carving-bay",
    "interval": 8,
    "label": "⛸️ Ice Carousel Carving Bay"
  }
};
