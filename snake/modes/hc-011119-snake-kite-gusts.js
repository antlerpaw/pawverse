// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011119-snake-kite-gusts",
  "label": "🪁 Snake Kite Gusts",
  "family": "kite",
  "desc": "Catch ribbon rings only while the gust flag is flying your way.",
  "tempo": 1.1,
  "rules": {
    "objective": "Kites strain above the festival field and three ribbon rings wait below. A gust flag shows the wind window: claim a ring only while the gust blows. Reach 11 points before the 85 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the kite layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D kite map geometry in the three.js scene, 4 obstacles, tick 86 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.1, clock 85 s.",
    "special": "Timing windows, not position: rings claimed in calm air do nothing, and the gust direction decides which ring is live. Patience is a steering input here.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011119-snake-kite-gusts",
    "🪁 Snake Kite Gusts",
    "Catch ribbon rings only while the gust flag is flying your way.",
    86,
    4,
    8,
    1,
    1,
    0,
    85,
    11,
    0
  ]
};
