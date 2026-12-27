// New era handcrafted per-mode rules file, swarm batch 31 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011316-snake-grindstone-treadle-edge",
  "label": "🪓 Snake Grindstone Treadle Edge",
  "family": "grindstone",
  "desc": "Wet the stone, treadle it up to speed, grind twice, strop the edge keen.",
  "tempo": 1.04,
  "rules": {
    "objective": "The treadle grindstone turns in its water trough and the snake head holds the blade. Wet the stone first, treadle it up to speed, grind the edge twice while it runs true, then strop it keen. A fourth treadle throws the blade and dry grinding burns the temper out.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D grindstone map geometry in the three.js scene, 6 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "GRINDSTONE: WET fills the trough. TREADLE spins the stone, two or three is grinding speed and a fourth throws the blade. GRIND needs a wet stone at speed, twice for an edge. STROP banks only after two grinds.",
    "study": "New mechanic, no variant and no reskin, swarm batch 31 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Stone wetted",
      "hint": "Stone wetted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Wheel treadled",
      "hint": "Wheel treadled - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Edge ground",
      "hint": "Edge ground - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Blade stropped",
      "hint": "Blade stropped - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "grindstone",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011316-snake-grindstone-treadle-edge",
    "🪓 Snake Grindstone Treadle Edge",
    "Wet the stone, treadle it up to speed, grind twice, strop the edge keen.",
    104,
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
