// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011127-snake-observatory-dome-slit",
  "label": "🔭 Snake Observatory Dome Slit",
  "family": "domeslit",
  "desc": "Crank the dome slit onto the moving star, then observe.",
  "tempo": 0.94,
  "rules": {
    "objective": "A star drifts across the observatory sky and the dome slit only opens where the crank pads point it. Align the slit with the star, then hold the telescope ring. Reach 11 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the domeslit layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D domeslit map geometry in the three.js scene, 3 obstacles, tick 98 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 95 s.",
    "special": "Angular alignment: crank pads rotate the slit in steps while the star keeps moving, so you solve a moving angle, not a sequence.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011127-snake-observatory-dome-slit",
    "🔭 Snake Observatory Dome Slit",
    "Crank the dome slit onto the moving star, then observe.",
    98,
    3,
    8,
    1,
    1,
    0,
    95,
    11,
    0
  ]
};
