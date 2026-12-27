// New era handcrafted per-mode rules file (rewrite batch 14, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "fish-market-dawn-auction",
  "name": "🐟 Fish Market Dawn Auction",
  "desc": "Dawn auction, gulls screaming, crates everywhere. Fast charges, collect 13.",
  "family": "fish-market-dawn-auction",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 1.1,
    "deerSpeed": 1,
    "chargeEvery": 0.72,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the fish-market-dawn-auction arena while 7 deer defend the meadow and the special system below keeps changing the route. Dawn auction, gulls screaming, crates everywhere. Fast charges, collect 13.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D fish-market-dawn-auction map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Dawn auction, gulls screaming, crates of silver fish everywhere and the auctioneer talks faster than the herd charges. Thirteen bones before the boats unload again. Be at a crate ring when the auction bell sounds and the auctioneer returns your dash. Sold, to the puppygirl with the bone."
  },
  "system": {
    "kind": "fish-market-dawn-auction",
    "interval": 8,
    "label": "🐟 Fish Market Dawn Auction"
  }
};
