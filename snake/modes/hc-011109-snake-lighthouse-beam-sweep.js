// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011109-snake-lighthouse-beam-sweep",
  "label": "🗼 Snake Lighthouse Beam Sweep",
  "family": "beam",
  "desc": "Collect the light buoys while the beam is on them, dodge it otherwise.",
  "tempo": 1.06,
  "rules": {
    "objective": "A lighthouse on the north rocks sweeps a bright beam across the dark map, and three buoys bob in the water. A buoy only pays when your head reaches it while the beam is shining on it. Between sweeps the buoys are just wet furniture. The beam moves at a steady, learnable pace, like a clock with opinions. Reach 11 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the beam layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D beam map geometry in the three.js scene, 4 obstacles, tick 90 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 90 s.",
    "special": "Timing against a rotating window: chase the beam and you arrive late, wait ahead of it and the buoy lights up under your head. The safe play is reading the sweep period and parking on the next buoy, the greedy play is racing the light across your own tail.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011109-snake-lighthouse-beam-sweep",
    "🗼 Snake Lighthouse Beam Sweep",
    "Collect the light buoys while the beam is on them, dodge it otherwise.",
    90,
    4,
    2,
    1,
    1,
    0,
    90,
    11,
    0
  ]
};
