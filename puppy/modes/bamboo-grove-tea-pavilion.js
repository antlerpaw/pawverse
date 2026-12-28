// New era handcrafted per-mode rules file (rewrite batch 41, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "bamboo-grove-tea-pavilion",
  "name": "🎋 Bamboo Grove Tea Pavilion",
  "desc": "Tea ceremony rules apply in the bamboo grove tea pavilion, but the herd never learned them. Collect 13 bones while 5 deer charge past the cast iron teapot.",
  "family": "bamboo-grove-tea-pavilion",
  "params": {
    "deer": 5,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.15,
    "playerSpeed": 1.01,
    "deerSpeed": 0.9,
    "chargeEvery": 0.95,
    "chargeSpeed": 0.96,
    "telegraph": 1,
    "invuln": 2.1
  },
  "rules": {
    "objective": "Collect 13 bones in the bamboo-grove-tea-pavilion arena while 5 deer defend the meadow and the special system below keeps changing the route. Tea ceremony rules apply in the bamboo grove tea pavilion, but the herd never learned them. Collect 13 bones while 5 deer charge past the cast iron teapot.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D bamboo grove tea pavilion: a raised tatami deck under a tiled roof, a cast iron teapot on its brazier, green bamboo culms in a thick stand behind and a stone water basin with a bamboo spout. 6 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 1 seconds.",
    "special": "Shishi-odoshi clack: every eight seconds the bamboo deer-scarer fills, tips and clacks against its stone, and the whole herd takes the sound as the starting signal for a ceremony charge, stand in a tea ring to pour the cup with both paws, the clack fades, your dash returns and the herd sits back down in the wrong order. Thirteen bones, seven hearts, and the drip before the clack is a timer you can hear across the grove.",
    "phases": [
      "bamboo dripping",
      "cup poured",
      "grove still"
    ],
    "props": [
      "cast iron teapot",
      "tatami deck",
      "bamboo culms",
      "stone water basin"
    ]
  },
  "system": {
    "kind": "bamboo-grove-tea-pavilion",
    "interval": 8,
    "label": "🎋 Bamboo Grove Tea Pavilion"
  }
};
