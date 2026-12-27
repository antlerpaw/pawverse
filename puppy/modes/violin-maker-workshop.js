// New era handcrafted per-mode rules file (rewrite batch 32, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "violin-maker-workshop",
  "name": "🎻 Violin Maker Workshop",
  "desc": "The herd has claimed the violin maker workshop and the varnish jars are now deer thrones. Fresh varnish makes the whole workshop smell like a forest holding its breath. Collect 11 bones while 5 deer charge past the luthier.",
  "family": "violin-maker-workshop",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 11,
    "boneCount": 5,
    "dashCd": 1.15,
    "playerSpeed": 0.97,
    "deerSpeed": 0.92,
    "chargeEvery": 0.88,
    "chargeSpeed": 0.97,
    "telegraph": 0.88,
    "invuln": 1.9,
    "night": true
  },
  "rules": {
    "objective": "Collect 11 bones in the violin-maker-workshop arena while 5 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the violin maker workshop and the varnish jars are now deer thrones. Fresh varnish makes the whole workshop smell like a forest holding its breath. Collect 11 bones while 5 deer charge past the luthier.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D violin maker workshop at night: moulds and rib garlands, varnish jars, clamps on a bench and scrolls drying by the lamp. 5 bones on the field, night arena, dash cooldown 1.15 seconds and deer charge telegraph 0.88 seconds.",
    "special": "Varnish hour: every ten seconds the fresh varnish settles and the workshop smells of forest, stand in a bench ring to turn a scroll and your dash returns. Eleven bones, six hearts, and five deer charging past the luthier.",
    "phases": [
      "varnish settling",
      "scroll turned",
      "lamp low"
    ],
    "props": [
      "violin moulds",
      "varnish jars",
      "bench clamps",
      "drying scrolls"
    ]
  },
  "system": {
    "kind": "violin-maker-workshop",
    "interval": 10,
    "label": "🎻 Violin Maker Workshop"
  }
};
