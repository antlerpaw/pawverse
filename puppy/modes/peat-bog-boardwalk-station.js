// New era handcrafted per-mode rules file (rewrite batch 53, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "peat-bog-boardwalk-station",
  "name": "📐 Peat Bog Boardwalk Station",
  "desc": "Bog cotton flags mark the transect and the herd keeps bouncing on the boardwalk planks. Collect 16 bones while 8 deer charge past the boardwalk plank stack.",
  "family": "peat-bog-boardwalk-station",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.07,
    "playerSpeed": 1.06,
    "deerSpeed": 0.97,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.03,
    "telegraph": 0.89,
    "invuln": 2
  },
  "rules": {
    "objective": "Collect 16 bones in the peat-bog-boardwalk-station arena while 8 deer defend the meadow and the special system below keeps changing the route. Bog cotton flags mark the transect and the herd keeps bouncing on the boardwalk planks. Collect 16 bones while 8 deer charge past the boardwalk plank stack.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D peat bog boardwalk station: boardwalk plank stacks, transect flag poles, dipwell tubes. 7 bones on the field, dash cooldown 1.07 seconds and deer charge telegraph 0.89 seconds.",
    "special": "Transect flagged: every eight seconds a bog cotton flag on the transect line blows flat, stand in a flag ring to replant the marker and read the dipwell before the survey line drifts, your dash returns and the herd stops bouncing the planks.",
    "phases": [
      "transect flagged",
      "transect flagged",
      "herd calmed"
    ],
    "props": [
      "boardwalk plank stacks",
      "transect flag poles",
      "dipwell tubes"
    ]
  },
  "system": {
    "kind": "peat-bog-boardwalk-station",
    "interval": 8,
    "label": "📐 Peat Bog Boardwalk Station"
  }
};
