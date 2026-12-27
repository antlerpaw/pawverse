// New era handcrafted per-mode rules file (rewrite batch 15, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "stained-glass-atelier",
  "name": "🪟 Stained Glass Atelier",
  "desc": "Lead came, coloured light and very careful paws. Golden bones, calm charges, collect 14.",
  "family": "stained-glass-atelier",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1.25,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.3
  },
  "rules": {
    "objective": "Collect bones in the stained-glass-atelier arena while 6 deer defend the meadow and the special system below keeps changing the route. Lead came, coloured light and very careful paws. Golden bones, calm charges, collect 14.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D stained-glass-atelier map geometry stands in the three.js meadow: tall window of coloured panes, glazier workbench with lead came, glass sheet racks in jewel colours, three coloured light pools on the floor. 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Lead came, coloured light and very careful paws in the glazier atelier. Golden bones appear often and charges are calm, so the craft is route planning, not panic. Every nine seconds the sun moves a pane: stand in a coloured light pool when it shifts and the glazier returns your dash, calms the herd and the light itself shields you briefly. Chase a golden bone out of the light and the deer do the cutting for you.",
    "phases": [
      "cut: plan the golden route",
      "lead: stand in a light pool on the shift",
      "solder: spend the shield on the next pane"
    ],
    "props": [
      "tall window of coloured panes",
      "glazier workbench with lead came",
      "glass sheet racks in jewel colours",
      "three coloured light pools on the floor"
    ]
  },
  "system": {
    "kind": "stained-glass-atelier",
    "interval": 9,
    "label": "🪟 Stained Glass Atelier"
  }
};
