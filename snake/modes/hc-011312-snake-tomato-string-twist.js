// New era handcrafted per-mode rules file, swarm batch 31 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011312-snake-tomato-string-twist",
  "label": "🍅 Snake Tomato String Twist",
  "family": "tomatostring",
  "desc": "Plant the cordon, twine it up the string, twist as it grows, pick the ripe truss.",
  "tempo": 0.96,
  "rules": {
    "objective": "Glasshouse cordon tomatoes climb a hanging string and the snake head is the grower hand. Plant the seedling, tie the string, twist the stem around it as it grows, and pick only when three twists have carried a truss to ripeness. A fourth twist snaps the stem and the plant is done.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tomatostring map geometry in the three.js scene, 6 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "TOMATO STRING: PLANT sets the cordon, TWINE ties the string once. TWIST wraps the stem, three twists ripen a truss, a fourth snaps it. PICK banks the truss only at exactly three twists, then the string is free for the next plant.",
    "study": "New mechanic, no variant and no reskin, swarm batch 31 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cordon planted",
      "hint": "Cordon planted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "String tied",
      "hint": "String tied - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Stem twisted",
      "hint": "Stem twisted - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Truss picked",
      "hint": "Truss picked - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "tomatostring",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011312-snake-tomato-string-twist",
    "🍅 Snake Tomato String Twist",
    "Plant the cordon, twine it up the string, twist as it grows, pick the ripe truss.",
    96,
    6,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
