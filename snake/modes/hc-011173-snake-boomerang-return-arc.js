// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011173-snake-boomerang-return-arc",
  "label": "🪃 Snake Boomerang Return Arc",
  "family": "boomerang",
  "desc": "Set angle and spin, throw, then be standing in the catch ring when it returns.",
  "tempo": 1.04,
  "rules": {
    "objective": "Three pads on the 3D throwing field set the throw before anything flies. ANGLE cycles the launch bearing through eight compass points, SPIN cycles backspin from lazy to fierce, and THROW launches the boomerang on a wide elliptical arc whose shape is fixed by those two choices. The catch ring appears where the arc will close, and the boomerang only counts as caught if your head is inside that ring in the final second of the flight. Arrive early and wait in the ring and the spin bleeds off, so the arc falls short. Miss the ring and the boomerang thuds into the grass and you walk the pads again. Catch two clean returns. Reach 12 points before the 100 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the boomerang layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D boomerang map geometry in the three.js scene, 3 obstacles, tick 99 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 100 s.",
    "special": "Two-parameter launch planning plus a timed rendezvous: the arc is decided before the throw, so the skill is choosing a return point you can actually reach in time, not steering the projectile.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011173-snake-boomerang-return-arc",
    "🪃 Snake Boomerang Return Arc",
    "Set angle and spin, throw, then be standing in the catch ring when it returns.",
    99,
    3,
    16,
    1,
    1,
    0,
    100,
    12,
    0
  ]
};
