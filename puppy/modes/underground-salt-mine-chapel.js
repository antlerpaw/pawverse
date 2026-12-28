// New era handcrafted per-mode rules file (rewrite batch 42, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "underground-salt-mine-chapel",
  "name": "⛏️ Underground Salt Mine Chapel",
  "desc": "Candles flicker in the underground salt mine chapel and the herd charges in reverent silence. Collect 17 bones while 8 deer charge past the salt crystal altar.",
  "family": "underground-salt-mine-chapel",
  "params": {
      "deer": 8,
      "hearts": 8,
      "bonesToWin": 17,
      "boneCount": 8,
      "dashCd": 1.2,
      "playerSpeed": 1.03,
      "deerSpeed": 0.96,
      "chargeEvery": 0.86,
      "chargeSpeed": 1.01,
      "telegraph": 0.92,
      "invuln": 2.1,
      "night": true
  },
  "rules": {
    "objective": "Collect 17 bones in the underground-salt-mine-chapel arena while 8 deer defend the meadow and the special system below keeps changing the route. Candles flicker in the underground salt mine chapel and the herd charges in reverent silence. Collect 17 bones while 8 deer charge past the salt crystal altar.",
    "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D underground salt mine chapel: A salt crystal altar under a carved salt chandelier, candle niches in white salt walls, brine channels in the floor and a timber shaft gate. 8 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.92 seconds.",
    "special": "Candle procession hush: every ten seconds the chapel candles gutter as one and the herd charges in reverent silence through the salt dust, stand in an altar ring to relight the tall candle, the flames stand straight, your dash returns and the herd kneels in the wrong pew. Seventeen bones, eight hearts, and the night is underground anyway.",
    "phases": ["candles guttering", "tall candle lit", "chapel hushed"],
    "props": ["salt crystal altar", "salt chandelier", "candle niches", "timber shaft gate"]
  },
  "system": {
    "kind": "underground-salt-mine-chapel",
    "interval": 10,
    "label": "⛏️ Underground Salt Mine Chapel"
  }
};
