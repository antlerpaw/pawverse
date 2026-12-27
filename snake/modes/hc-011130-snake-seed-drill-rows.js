// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011130-snake-seed-drill-rows",
  "label": "🌱 Snake Seed Drill Rows",
  "family": "seeddrill",
  "desc": "Plant four furrows in a straight row without crossing your line.",
  "tempo": 1.08,
  "rules": {
    "objective": "The seed drill plants where your head passes. Sow four furrow pads in one straight row, left to right, without doubling back over planted ground. Reach 12 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the seeddrill layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D seeddrill map geometry in the three.js scene, 6 obstacles, tick 90 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 90 s.",
    "special": "Straight-line constraint: direction discipline is the mechanic, a single reversal spoils the row and the drill starts over.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011130-snake-seed-drill-rows",
    "🌱 Snake Seed Drill Rows",
    "Plant four furrows in a straight row without crossing your line.",
    90,
    6,
    1,
    1,
    1,
    0,
    90,
    12,
    0
  ]
};
