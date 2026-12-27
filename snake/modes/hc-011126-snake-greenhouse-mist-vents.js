// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011126-snake-greenhouse-mist-vents",
  "label": "🌫️ Snake Greenhouse Mist Vents",
  "family": "mistvents",
  "desc": "Open three mist vents before the humidity meter fills.",
  "tempo": 1.06,
  "rules": {
    "objective": "Humidity climbs inside the glasshouse and three roof vents sigh open one at a time. Visit each open vent before the meter fills, then take the dry ring. Reach 11 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the mistvents layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D mistvents map geometry in the three.js scene, 5 obstacles, tick 92 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 90 s.",
    "special": "Decay race: the meter drains your progress, so route order is set by time, not distance, and a late vent resets the whole mist cycle.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011126-snake-greenhouse-mist-vents",
    "🌫️ Snake Greenhouse Mist Vents",
    "Open three mist vents before the humidity meter fills.",
    92,
    5,
    2,
    1,
    1,
    0,
    90,
    11,
    0
  ]
};
