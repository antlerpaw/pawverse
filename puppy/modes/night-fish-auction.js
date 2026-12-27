// New era handcrafted per-mode rules file (rewrite batch 28, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "night-fish-auction",
  "name": "🐟 Night Fish Auction",
  "desc": "Crates of ice and shouting buyers fill the auction hall before dawn. Collect 13 bones, with golden bones worth 2 appearing among the fish boxes.",
  "family": "night-fish-auction",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.25,
    "playerSpeed": 1.05,
    "deerSpeed": 0.95,
    "chargeEvery": 0.95,
    "chargeSpeed": 1,
    "telegraph": 0.95,
    "invuln": 2.1,
    "goldenValue": 2,
    "goldenChance": 0.35
  },
  "rules": {
    "objective": "Collect 13 bones in the night-fish-auction arena while 6 deer defend the meadow and the special system below keeps changing the route. Crates of ice and shouting buyers fill the auction hall before dawn. Collect 13 bones, with golden bones worth 2 appearing among the fish boxes.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D fish auction hall: iced fish crates in rows, auctioneer rostrum, hanging scales and wet concrete lanes. 6 bones on the field, dash cooldown 1.25 seconds and deer charge telegraph 0.95 seconds, golden bones worth 2.",
    "special": "Call the lot: every ten seconds the auctioneer calls the next lot and buyers shout, stand in a crate ring to knock the lot down and your dash returns. Thirteen bones, golden ones worth two among the boxes.",
    "phases": [
      "lot called",
      "buyers shouting",
      "lot knocked down"
    ],
    "props": [
      "fish crates",
      "rostrum",
      "hanging scales",
      "ice lanes"
    ]
  },
  "system": {
    "kind": "night-fish-auction",
    "interval": 10,
    "label": "🐟 Night Fish Auction"
  }
};
