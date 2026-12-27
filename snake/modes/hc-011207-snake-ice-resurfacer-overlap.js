// New era handcrafted per-mode rules file, night swarm 2026-12-27 14:55.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011207-snake-ice-resurfacer-overlap",
  "label": "🧊 Snake Ice Resurfacer Overlap",
  "family": "resurfacer",
  "desc": "Drive the resurfacer in overlapping lanes so no rough strip survives between passes.",
  "tempo": 1.0,
  "rules": {
    "objective": "The rink is scarred with skate cuts and your resurfacer lays a fresh sheet one lane wide. Steer lane by lane from boards to boards: each pass must overlap the previous wet lane by a little, because a gap leaves a rough strip that fails inspection, while too much overlap wastes water and the tank runs dry before the far boards. Finish the sheet with water to spare, then do it again with a narrower blade, to bank the layer. Reach 12 points before the 120 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D resurfacer map geometry in the three.js scene, 3 obstacles, tick 100 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "Coverage with overlap budget: full coverage is required and redundancy is rationed.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27 14:55. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011207-snake-ice-resurfacer-overlap",
    "🧊 Snake Ice Resurfacer Overlap",
    "Drive the resurfacer in overlapping lanes so no rough strip survives between passes.",
    100,
    3,
    32,
    1,
    1,
    0,
    120,
    12,
    0
  ]
};
