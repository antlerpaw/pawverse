// New era handcrafted per-mode rules file (rewrite batch 48, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "marquetry-veneer-press-room",
  "name": "🪚 Marquetry Veneer Press Room",
  "desc": "The marquetry press room inlays walnut suns while the herd tramples the pattern cartoons. Collect 12 bones while 5 deer charge past the walnut veneer flitch.",
  "family": "marquetry-veneer-press-room",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.13,
    "playerSpeed": 1.02,
    "deerSpeed": 0.92,
    "chargeEvery": 0.92,
    "chargeSpeed": 0.98,
    "telegraph": 0.94,
    "invuln": 2.1
  },
  "rules": {
    "objective": "Collect 12 bones in the marquetry-veneer-press-room arena while 5 deer defend the meadow and the special system below keeps changing the route. The marquetry press room inlays walnut suns while the herd tramples the pattern cartoons. Collect 12 bones while 5 deer charge past the walnut veneer flitch.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D marquetry veneer press room: walnut veneer flitches, pattern cartoons, a screw press and sand shading pots. 5 bones on the field, dash cooldown 1.13 seconds and deer charge telegraph 0.94 seconds.",
    "special": "Cartoon saved: every eight seconds the herd tramples the pattern cartoons and veneer suns scatter, stand in a press ring to save the cartoon, the press clamps flat, your dash returns and the sun goes back together. Twelve bones, six hearts, mind the scatter.",
    "phases": [
      "cartoons trampled",
      "cartoon saved",
      "press clamping"
    ],
    "props": [
      "veneer flitches",
      "pattern cartoons",
      "screw press",
      "sand pots"
    ]
  },
  "system": {
    "kind": "marquetry-veneer-press-room",
    "interval": 8,
    "label": "🪚 Marquetry Veneer Press Room"
  }
};
