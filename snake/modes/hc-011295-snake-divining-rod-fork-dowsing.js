// New era handcrafted per-mode rules file, swarm batch 28 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011295-snake-divining-rod-fork-dowsing",
  "label": "🌿 Snake Divining Rod Fork Dowsing",
  "family": "diviningfork",
  "desc": "Dowse the hidden spring: the fork dips weak near, strong on the water.",
  "tempo": 1.02,
  "rules": {
    "objective": "A spring runs hidden under the meadow in one compass direction and the forked hazel rod is the only instrument. A neighbouring direction makes the rod dip weak, the opposite direction leaves it still, and three wrong guesses move the water.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D diviningfork map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "DOWSING FEEDBACK: guess NORTH, EAST, SOUTH or WEST. Adjacent to the spring the rod dips weak, opposite it stays still, on the spring it pulls down hard. Three wrong guesses and the spring shifts one direction clockwise.",
    "study": "New mechanic, no variant and no reskin, swarm batch 28 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Fork cut",
      "hint": "Fork cut - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Field walked",
      "hint": "Field walked - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Rod dipping",
      "hint": "Rod dipping - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Spring found",
      "hint": "Spring found - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "diviningfork",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011295-snake-divining-rod-fork-dowsing",
    "🌿 Snake Divining Rod Fork Dowsing",
    "Dowse the hidden spring: the fork dips weak near, strong on the water.",
    102,
    5,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
