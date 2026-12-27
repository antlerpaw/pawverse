// New era handcrafted per-mode rules file, swarm 2026-12-27 15:15.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011214-snake-cable-stay-tension-tuning",
  "label": "🌉 Snake Cable Stay Tension Tuning",
  "family": "cablestay",
  "desc": "Tension each stay until its sag and pitch match the deck load.",
  "tempo": 1.06,
  "rules": {
    "objective": "Four stay cables hold a bridge deck. Each stay sags under load and rings at a pitch set by its tension; tighten or slacken the selected stay until sag and pitch both sit in the green, then move to the next, knowing tensioning one stay shifts its neighbours a little. Tune the whole fan twice, the second deck heavier, to bank the layer. Reach 14 points before the 125 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D cablestay map geometry in the three.js scene, 5 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 125 s.",
    "special": "Coupled tuning: adjusting one cable perturbs its neighbours, order matters.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:15. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011214-snake-cable-stay-tension-tuning",
    "🌉 Snake Cable Stay Tension Tuning",
    "Tension each stay until its sag and pitch match the deck load.",
    100,
    5,
    0,
    1,
    1,
    0,
    125,
    14,
    0
  ]
};
