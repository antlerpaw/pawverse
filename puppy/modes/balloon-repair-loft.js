// New era handcrafted per-mode rules file (rewrite batch 21, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "balloon-repair-loft",
  "name": "🎈 Balloon Repair Loft",
  "desc": "Sew ripstop patches while the basket deer supervises. Fog, slow deer, collect 12.",
  "family": "balloon-repair-loft",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 0.85,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "fog": [14208960, 6, 32],
    "goldenValue": 3,
    "goldenChance": 0
  },
  "rules": {
    "objective": "Collect bones in the balloon-repair-loft arena while 6 deer defend the meadow and the special system below keeps changing the route. Sew ripstop patches while the basket deer supervises. Fog, slow deer, collect 12.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D balloon repair loft in fog: a half inflated envelope draped over trestles, ripstop patch table, sewing machine bench and the basket in the corner. 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Ripstop only tears in squares, so every patch is cut on the grid and sewn with the grain, never across it. Every ten seconds the loft fan sighs and the envelope lifts: stand in a trestle ring and your dash returns under the rising cloth. Sew a patch in the fog without pinning and the basket deer supervises your unpicking. Twelve bones, slow deer, seams everywhere.",
    "phases": ["pin the patch", "sew with the grain", "fan test lift"],
    "props": ["draped envelope", "patch table", "sewing bench", "wicker basket"]
  },
  "system": {
    "kind": "balloon-repair-loft",
    "interval": 10,
    "label": "🎈 Balloon Repair Loft"
  }
};
