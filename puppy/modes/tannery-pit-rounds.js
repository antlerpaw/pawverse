// New era handcrafted per-mode rules file (rewrite batch 20, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "tannery-pit-rounds",
  "name": "🟤 Tannery Pit Rounds",
  "desc": "Turn the hides, mind the pits, hold your nose. Night, fog, collect 12 on the far side of the yard.",
  "family": "tannery-pit-rounds",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 0.9,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "night": true,
    "fog": [
      2761758,
      6,
      30
    ]
  },
  "rules": {
    "objective": "Collect bones in the tannery-pit-rounds arena while 6 deer defend the meadow and the special system below keeps changing the route. Turn the hides, mind the pits, hold your nose. Night, fog, collect 12 on the far side of the yard.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D tannery yard at night in fog: rows of bark pits, hides on frames, lime vats and hanging lanterns. 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Hides move pit to pit, stronger liquor each round, and a hide left unturned tans uneven and stiff. Every ten seconds the tanner lifts the next hide: stand in a pit ring and your dash returns while the herd holds its nose. Splash through a lime ring out of turn and everything smells worse. Twelve bones on the far side, fog thick, deer slow and disgusted.",
    "phases": [
      "lime first",
      "bark pits stronger",
      "turn every hide"
    ],
    "props": [
      "bark pit rows",
      "hides on frames",
      "lime vats",
      "yard lanterns"
    ]
  },
  "system": {
    "kind": "tannery-pit-rounds",
    "interval": 10,
    "label": "🟤 Tannery Pit Rounds"
  }
};
