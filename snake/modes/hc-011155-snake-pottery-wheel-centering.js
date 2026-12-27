// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011155-snake-pottery-wheel-centering",
  "label": "🏺 Snake Pottery Wheel Centering",
  "family": "pottery",
  "desc": "Center the wobbling clay by pressing the pad opposite its lean.",
  "tempo": 0.96,
  "rules": {
    "objective": "A clay lump spins on the wheel and leans one way, shown by the glowing lean arrow. Press the pressure pad on the opposite side to push it back to center; pressing the lean side makes the wobble worse and resets your streak. Center it four times in a row and the pot walls rise true. Reach 12 points before the 100 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the pottery layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pottery map geometry in the three.js scene, 3 obstacles, tick 102 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 100 s.",
    "special": "Opposite-force centering: the correct pad is always across from the shown lean, never the glowing side.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011155-snake-pottery-wheel-centering",
    "🏺 Snake Pottery Wheel Centering",
    "Center the wobbling clay by pressing the pad opposite its lean.",
    102,
    3,
    1,
    1,
    1,
    0,
    100,
    12,
    0
  ]
};
