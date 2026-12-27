// New era handcrafted per-mode rules file (rewrite batch 20, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "winter-trades-finale",
  "name": "🎀 Winter Trades Finale",
  "desc": "Ribbons on the ice saw, the sled runner and the forge bellows. Golden bones, fast dash, collect 16.",
  "family": "winter-trades-finale",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.75,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.45
  },
  "rules": {
    "objective": "Collect bones in the winter-trades-finale arena while 7 deer defend the meadow and the special system below keeps changing the route. Ribbons on the ice saw, the sled runner and the forge bellows. Golden bones, fast dash, collect 16.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D winter trades finale yard: ribbon arch over ice saw, sled and forge bellows, chequered snow and golden glints. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Every trade hangs its ribbon on the arch in turn: ice saw, sled runner, candle rack, forge bellows. Every ten seconds the finale bell rings for the next ribbon: stand in the arch ring and your dash returns while the whole yard applauds. Rush a ribbon out of order and the trades argue. Sixteen bones, golden everywhere, fast dash, herd in a hurry.",
    "phases": [
      "ice saw ribbon",
      "sled ribbon",
      "bellows ribbon"
    ],
    "props": [
      "ribbon arch",
      "ice saw and sled",
      "forge bellows",
      "chequered snow"
    ]
  },
  "system": {
    "kind": "winter-trades-finale",
    "interval": 10,
    "label": "🎀 Winter Trades Finale"
  }
};
