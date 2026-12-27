// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011193-snake-bell-change-ringing",
  "label": "🔔 Snake Bell Change Ringing",
  "family": "changering",
  "desc": "Swap neighbouring bells row by row until the ringing order matches the target permutation.",
  "tempo": 0.94,
  "rules": {
    "objective": "Four bells hang in a 3D tower and ring in the order they stand. The only move change ringing allows is swapping one pair of neighbouring bells per row: stand on SWAP 1-2, SWAP 2-3 or SWAP 3-4 and those two bells trade places and ring. Reach the target order shown in the readout using only adjacent swaps, planning the permutation instead of shuffling at random, because every swap is counted and the second target is further from home. Two target orders rung clean bank the layer. Reach 12 points before the 110 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D changering map geometry in the three.js scene, 3 obstacles, tick 102 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 110 s.",
    "special": "Permutation by adjacent transpositions: the target order is reachable only through neighbour swaps, so the puzzle is sorting-network planning, not selection.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011193-snake-bell-change-ringing",
    "🔔 Snake Bell Change Ringing",
    "Swap neighbouring bells row by row until the ringing order matches the target permutation.",
    102,
    3,
    32,
    1,
    1,
    0,
    110,
    12,
    0
  ]
};
