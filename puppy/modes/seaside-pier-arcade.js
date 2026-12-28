// New era handcrafted per-mode rules file (rewrite batch 38, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "seaside-pier-arcade",
  "name": "🎡 Seaside Pier Arcade",
  "desc": "The herd has won every prize at the seaside pier arcade and refuses to leave the claw machine. Collect 12 bones while 5 deer charge past the token changer tray.",
  "family": "seaside-pier-arcade",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 0.98,
    "deerSpeed": 0.9,
    "chargeEvery": 0.94,
    "chargeSpeed": 0.96,
    "telegraph": 0.96,
    "invuln": 2.1,
    "goldenChance": 0.3,
    "goldenValue": 2
  },
  "rules": {
    "objective": "Collect 12 bones in the seaside-pier-arcade arena while 5 deer defend the meadow and the special system below keeps changing the route. The herd has won every prize at the seaside pier arcade and refuses to leave the claw machine. Collect 12 bones while 5 deer charge past the token changer tray.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D seaside pier arcade: a claw machine full of plush deer, a token changer with its steel tray, prize shelves of striped rock and a change booth under festoon bulbs. 5 bones on the field, dash cooldown 1.2 seconds, deer charge telegraph 0.96 seconds and golden bones worth 2.",
    "special": "Claw drop: every ten seconds the claw machine finishes a free credit and the claw hovers over the plush pile waiting for a drop, stand in a cabinet ring to hit the button and fish out a prize, and your dash returns while the herd applauds the win and calms. Twelve bones, six hearts, and golden bones score double like a jackpot payout in tokens.",
    "phases": [
      "credit loaded",
      "claw dropping",
      "prize won"
    ],
    "props": [
      "claw machine",
      "token changer",
      "prize shelves",
      "change booth"
    ]
  },
  "system": {
    "kind": "seaside-pier-arcade",
    "interval": 10,
    "label": "🎡 Seaside Pier Arcade"
  }
};
