// New era handcrafted per-mode rules file (rewrite batch 17, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "peat-cutting-season",
  "name": "🟫 Peat Cutting Season",
  "desc": "Cut, stack, dry, repeat until the bog gives up. Survival with 6 deer to start and fog over the cuttings.",
  "family": "peat-cutting-season",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": Infinity,
    "boneCount": 6,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "fog": [
      14208960,
      6,
      34
    ],
    "goldenChance": 0.3,
    "survival": true
  },
  "rules": {
    "objective": "Collect bones in the peat-cutting-season arena while 6 deer defend the meadow and the special system below keeps changing the route. Cut, stack, dry, repeat until the bog gives up. Survival with 6 deer to start and fog over the cuttings.",
    "win": "Survive as long as hearts last while another deer joins every 30 seconds. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D peat bog with cut trenches, stacked peat turves drying and fog over the cuttings stands in the three.js meadow. 6 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Survival on the bog: cut turves stand in drying stacks and the fog hides the trench edges. Every ten seconds the peat cutter whistles the stack check: stand in a stack ring and your dash returns and the herd settles into the fog. Wander the cuttings chasing golden bones and another deer joins every thirty seconds while the trenches funnel you into charges. No finish line, only dry turves and hearts.",
    "phases": [
      "cut: trenches in fog",
      "stack: whistle rings",
      "dry: survive the growing herd"
    ],
    "props": [
      "cut peat trenches",
      "stacked turves drying in rows",
      "bog pools between cuttings",
      "turf barrow on planks"
    ]
  },
  "system": {
    "kind": "peat-cutting-season",
    "interval": 10,
    "label": "🟫 Peat Cutting Season"
  }
};
