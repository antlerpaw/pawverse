// New era handcrafted per-mode rules file (rewrite batch 18, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "sled-workshop-runners",
  "name": "🛷 Sled Workshop Runners",
  "desc": "Bend ash runners over steam and argue about varnish. Only 4 bones on the field, collect 11, intern moves one every 8s.",
  "family": "sled-workshop-runners",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 11,
    "boneCount": 4,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "internEvery": 8
  },
  "rules": {
    "objective": "Collect bones in the sled-workshop-runners arena while 6 deer defend the meadow and the special system below keeps changing the route. Bend ash runners over steam and argue about varnish. Only 4 bones on the field, collect 11, intern moves one every 8s.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D sled workshop with steam bending jig, ash runners, varnish bench and finished sleds stands in the three.js meadow. 4 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Ash bends over steam and holds the curve when it cools on the jig, but only four bones sit on the field and the intern teleports one every eight seconds, so every route is provisional. Every ten seconds the sled maker lifts a runner from the steam: stand in a jig ring and your dash returns while the herd admires the varnish. Argue about finish by the bench and six deer charge between the sleds. Eleven bones, scarce field, mind the intern.",
    "phases": [
      "steam: ash on the bending jig",
      "bend: runners cooling in curve",
      "varnish: jig rings"
    ],
    "props": [
      "steam bending jig with ash runners",
      "varnish bench and brushes",
      "finished sleds in a row",
      "jig rings by the steam box"
    ]
  },
  "system": {
    "kind": "sled-workshop-runners",
    "interval": 10,
    "label": "🛷 Sled Workshop Runners"
  }
};
