// New era handcrafted per-mode rules file (rewrite batch 23, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "salt-mine-gallery",
  "name": "🧂 Salt Mine Gallery",
  "desc": "Carve a chapel in the salt while the herd licks the pillars. Fog, slow charges, collect 12, only 4 bones out.",
  "family": "salt-mine-gallery",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 4,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 0.9,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "fog": [
      15262420,
      6,
      31
    ]
  },
  "rules": {
    "objective": "Collect bones in the salt-mine-gallery arena while 6 deer defend the meadow and the special system below keeps changing the route. Carve a chapel in the salt while the herd licks the pillars. Fog, slow charges, collect 12, only 4 bones out.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D salt mine gallery in fog: carved salt pillars and chapel arch, chandelier of salt crystals, rail track into the dark. 4 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds, slow charges.",
    "special": "Carve the chapel: every ten seconds the chandelier crystals catch the lamp light and ring faintly, stand in a pillar ring and your dash returns. Only four bones out at a time, twelve to collect, slow charges in the salt fog.",
    "phases": [
      "lamps lit",
      "pillars carved",
      "chapel glow"
    ],
    "props": [
      "salt pillars",
      "chapel arch",
      "crystal chandelier",
      "rail track"
    ]
  },
  "system": {
    "kind": "salt-mine-gallery",
    "interval": 10,
    "label": "🧂 Salt Mine Gallery"
  }
};
