// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011123-snake-irrigation-channels",
  "label": "💧 Snake Irrigation Channels",
  "family": "irrigation",
  "desc": "Route water pad to pad until the dry beds bloom.",
  "tempo": 0.98,
  "rules": {
    "objective": "Three channel pads cross the greenhouse floor and dry beds wait at the far end. Visit the pads in flow order to send water down the channels, then stand in the bloom ring. Reach 11 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the irrigation layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D irrigation map geometry in the three.js scene, 5 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 90 s.",
    "special": "Flow order is plumbing logic: water only travels downhill through pads visited in sequence, a wrong pad floods the channel and resets. You are the aqueduct.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011123-snake-irrigation-channels",
    "💧 Snake Irrigation Channels",
    "Route water pad to pad until the dry beds bloom.",
    96,
    5,
    0,
    1,
    1,
    0,
    90,
    11,
    0
  ]
};
