// New era handcrafted per-mode rules file (rewrite batch 34, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "rocket-assembly-hangar",
  "name": "🚀 Rocket Assembly Hangar",
  "desc": "The herd has claimed the rocket assembly hangar and the fuel lines are now deer thrones. The rocket sleeps on its cradle while checklists multiply like rabbits. Collect 18 bones while 7 deer charge past the technician.",
  "family": "rocket-assembly-hangar",
  "params": {
    "deer": 7,
    "hearts": 5,
    "bonesToWin": 18,
    "boneCount": 4,
    "dashCd": 1.5,
    "playerSpeed": 1.11,
    "deerSpeed": 1.06,
    "chargeEvery": 0.85,
    "chargeSpeed": 1.11,
    "telegraph": 0.94,
    "invuln": 1.8
  },
  "rules": {
    "objective": "Collect 18 bones in the rocket-assembly-hangar arena while 7 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the rocket assembly hangar and the fuel lines are now deer thrones. The rocket sleeps on its cradle while checklists multiply like rabbits. Collect 18 bones while 7 deer charge past the technician.",
    "win": "Reach 18 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 5 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D rocket assembly hangar: the rocket on its cradle, fuel lines snaking to the tanks, checklist boards and a gantry crane overhead. 4 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.94 seconds.",
    "special": "Clear the checklist: every eleven seconds a checklist page flips and the crane creeps, stand in a gantry ring to sign the page and your dash returns. Eighteen bones, five hearts, and seven deer charging past the technician.",
    "phases": [
      "page flipping",
      "crane creeping",
      "checklist signed"
    ],
    "props": [
      "rocket cradle",
      "fuel lines",
      "checklist boards",
      "gantry crane"
    ]
  },
  "system": {
    "kind": "rocket-assembly-hangar",
    "interval": 11,
    "label": "🚀 Rocket Assembly Hangar"
  }
};
