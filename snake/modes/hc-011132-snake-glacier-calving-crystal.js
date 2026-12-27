// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011132-snake-glacier-calving-crystal",
  "label": "🧊 Snake Glacier Calving Crystal",
  "family": "calving",
  "desc": "Dodge the telegraphed ice fall, then grab the crystal it frees.",
  "tempo": 1.04,
  "rules": {
    "objective": "The glacier face groans and a shadow column marks where ice will calve. Stay clear of the fall, then dive into the rubble ring for the crystal it frees. Reach 11 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the calving layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D calving map geometry in the three.js scene, 5 obstacles, tick 92 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 90 s.",
    "special": "Telegraphed hazard then reward in the same spot: patience outside the shadow, speed inside it, the opposite of every collect ring.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011132-snake-glacier-calving-crystal",
    "🧊 Snake Glacier Calving Crystal",
    "Dodge the telegraphed ice fall, then grab the crystal it frees.",
    92,
    5,
    32,
    1,
    1,
    0,
    90,
    11,
    0
  ]
};
