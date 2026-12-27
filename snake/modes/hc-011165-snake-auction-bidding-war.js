// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011165-snake-auction-bidding-war",
  "label": "🔨 Snake Auction Bidding War",
  "family": "auction",
  "desc": "Outbid the rival deer under budget, then drop the hammer yourself.",
  "tempo": 1.06,
  "rules": {
    "objective": "Bid on the lot with the +1, +3 and +5 pads. The rival deer instantly outbids you by one until its secret ceiling, then falls silent and you lead. Your purse holds 20: bid past it and you are thrown out of the saleroom. When you lead, step on HAMMER to close the sale; hammering while the deer leads hands it the lot. Win two lots. Reach 12 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the auction layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D auction map geometry in the three.js scene, 4 obstacles, tick 98 ms, flags 17 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 95 s.",
    "special": "Increment bidding against a hidden ceiling: small raises probe the rival, big jumps risk the budget, and you choose when to close.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011165-snake-auction-bidding-war",
    "🔨 Snake Auction Bidding War",
    "Outbid the rival deer under budget, then drop the hammer yourself.",
    98,
    4,
    17,
    1,
    1,
    0,
    95,
    12,
    0
  ]
};
