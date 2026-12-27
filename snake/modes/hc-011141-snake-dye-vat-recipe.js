// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011141-snake-dye-vat-recipe",
  "label": "🎨 Snake Dye Vat Recipe",
  "family": "dyemix",
  "desc": "Dip the cloth in the recipe order of dye vats.",
  "tempo": 1.02,
  "rules": {
    "objective": "Three dye vats bubble red, yellow and blue, and the recipe card names an order of dips for the cloth. Dip in exactly that order, because one wrong vat muddies the cloth and restarts the recipe. Finish the order and carry the cloth to the drying ring. Reach 12 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the dyemix layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D dyemix map geometry in the three.js scene, 3 obstacles, tick 97 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 95 s.",
    "special": "Ordered colour recipe: the same vats in a different order fail, sequence is the whole mechanic, not collection.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011141-snake-dye-vat-recipe",
    "🎨 Snake Dye Vat Recipe",
    "Dip the cloth in the recipe order of dye vats.",
    97,
    3,
    1,
    1,
    1,
    0,
    95,
    12,
    0
  ]
};
