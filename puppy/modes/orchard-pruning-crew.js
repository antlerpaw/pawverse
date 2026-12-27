// New era handcrafted per-mode rules file (rewrite batch 28, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "orchard-pruning-crew",
  "name": "🍎 Orchard Pruning Crew",
  "desc": "Ladders and pruning saws lean against the apple trees as the crew takes a break. Collect 12 bones while 7 larger deer charge down the orchard rows.",
  "family": "orchard-pruning-crew",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 0.9,
    "chargeEvery": 1.05,
    "chargeSpeed": 0.95,
    "telegraph": 1.05,
    "invuln": 2.4,
    "goldenValue": 3,
    "goldenChance": 0,
    "deerScale": 1.12
  },
  "rules": {
    "objective": "Collect 12 bones in the orchard-pruning-crew arena while 7 deer defend the meadow and the special system below keeps changing the route. Ladders and pruning saws lean against the apple trees as the crew takes a break. Collect 12 bones while 7 larger deer charge down the orchard rows.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D orchard: apple tree rows, leaning ladders, pruning saw bench and stacked brush piles. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 1.05 seconds, larger deer.",
    "special": "Stack the brush: every ten seconds the crew bell rings for the next row, stand in a brush ring to stack the prunings and your dash returns. Twelve bones between the rows, seven larger deer charging.",
    "phases": [
      "bell ringing",
      "row pruned",
      "brush stacked"
    ],
    "props": [
      "apple rows",
      "ladders",
      "saw bench",
      "brush piles"
    ]
  },
  "system": {
    "kind": "orchard-pruning-crew",
    "interval": 10,
    "label": "🍎 Orchard Pruning Crew"
  }
};
