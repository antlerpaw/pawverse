// New era handcrafted per-mode rules file, swarm batch 54 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011452-snake-cotton-gin-seed-comb",
  "label": "✨ Snake Cotton Gin Seed Comb",
  "family": "cottongin",
  "desc": "Feed the bolls, turn the saw drum, brush the lint, drop the seed.",
  "tempo": 0.98,
  "rules": {
    "objective": "A cotton gin separates fibre from seed with a drum of fine saw teeth: the teeth catch the lint and pull it through ribs too narrow for the seeds, a rotating brush strips the lint off the saws, and the cleaned seed falls out below. Feeding faster than the brush clears packs lint round the drum, and seed left in the lint ruins the bale.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D cottongin map geometry in the three.js scene, 6 obstacles, tick 100 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "COTTONGIN: FEED loads the hopper twice, SAWS turns the toothed drum twice, BRUSH only strips lint off turning saws, SEED banks the clean drop, two rounds bank 3 bonus points. Sawing an empty hopper dulls the teeth, dropping seed before brushing bales the seed back in.",
    "study": "New mechanic, no variant and no reskin, swarm batch 54 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Bolls fed",
      "hint": "Bolls fed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Saw drum turned",
      "hint": "Saw drum turned - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Lint brushed",
      "hint": "Lint brushed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Seed dropped",
      "hint": "Seed dropped - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "cottongin",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011452-snake-cotton-gin-seed-comb",
    "✨ Snake Cotton Gin Seed Comb",
    "Feed the bolls, turn the saw drum, brush the lint, drop the seed.",
    100,
    6,
    16,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
