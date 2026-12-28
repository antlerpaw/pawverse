// New era handcrafted per-mode rules file (rewrite batch 42, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "lavender-distillery-barn",
  "name": "💜 Lavender Distillery Barn",
  "desc": "Lavender steam makes the lavender distillery barn herd calm, fragrant and weirdly fast. Collect 16 bones while 7 deer charge past the copper still dome.",
  "family": "lavender-distillery-barn",
  "params": {
      "deer": 7,
      "hearts": 8,
      "bonesToWin": 16,
      "boneCount": 7,
      "dashCd": 1.2,
      "playerSpeed": 1.02,
      "deerSpeed": 0.94,
      "chargeEvery": 0.9,
      "chargeSpeed": 1,
      "telegraph": 0.94,
      "invuln": 2.1,
      "goldenChance": 0.35,
      "goldenValue": 2
  },
  "rules": {
    "objective": "Collect 16 bones in the lavender-distillery-barn arena while 7 deer defend the meadow and the special system below keeps changing the route. Lavender steam makes the lavender distillery barn herd calm, fragrant and weirdly fast. Collect 16 bones while 7 deer charge past the copper still dome.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D lavender distillery barn: Copper still dome over a brick firebox, bundled lavender sheaves on drying racks, a swan-neck pipe into the condenser barrel and purple rows behind the barn. 7 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.94 seconds.",
    "special": "Still charge steam: every eight seconds the copper still sighs out a lavender steam cloud and the whole herd charges through the fragrance with eyes half shut, stand in a condenser ring to draw the first hydrosol, the cloud thins, your dash returns and the herd grazes in a perfumed daze. Sixteen bones, eight hearts, and the golden bones smell of the first run.",
    "phases": ["still charging", "hydrosol drawn", "barn fragrant"],
    "props": ["copper still dome", "lavender sheaves", "condenser barrel", "drying racks"]
  },
  "system": {
    "kind": "lavender-distillery-barn",
    "interval": 8,
    "label": "💜 Lavender Distillery Barn"
  }
};
