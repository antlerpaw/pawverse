// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011135-snake-millwheel-gear-gap",
  "label": "⚙️ Snake Millwheel Gear Gap",
  "family": "geargap",
  "desc": "Enter the gear ring only when the tooth gap aligns.",
  "tempo": 1.06,
  "rules": {
    "objective": "A great millwheel gear turns over the yard and its tooth gap sweeps past the entry ring. Slip through the ring while the gap aligns, three clean passes bank. Reach 11 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the geargap layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D geargap map geometry in the three.js scene, 4 obstacles, tick 94 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 90 s.",
    "special": "Rotating phase gate: the ring is always there but only open in one phase, timing entry beats speed and early entry bounces the count.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011135-snake-millwheel-gear-gap",
    "⚙️ Snake Millwheel Gear Gap",
    "Enter the gear ring only when the tooth gap aligns.",
    94,
    4,
    0,
    1,
    1,
    0,
    90,
    11,
    0
  ]
};
