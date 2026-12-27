// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011121-snake-canal-lock-level",
  "label": "🚪 Snake Canal Lock Level",
  "family": "canallock",
  "desc": "Crank both lock pads to raise the water, then ride the boat ring.",
  "tempo": 0.96,
  "rules": {
    "objective": "A canal lock chamber holds a little boat. Crank the two lock pads alternately to raise the water level step by step, then board the boat ring at full level. Reach 10 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 10 points. The fastest line plays the canallock layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D canallock map geometry in the three.js scene, 6 obstacles, tick 94 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 95 s.",
    "special": "Level raising is sequential state: each crank lifts the water one notch and the boat visibly rises. Boarding early does nothing, the water decides when you may pass.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011121-snake-canal-lock-level",
    "🚪 Snake Canal Lock Level",
    "Crank both lock pads to raise the water, then ride the boat ring.",
    94,
    6,
    1,
    1,
    1,
    0,
    95,
    10,
    0
  ]
};
