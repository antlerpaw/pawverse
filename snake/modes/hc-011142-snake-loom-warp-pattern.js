// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011142-snake-loom-warp-pattern",
  "label": "🧵 Snake Loom Warp Pattern",
  "family": "loom",
  "desc": "Toggle warp threads over and under to match the pattern row.",
  "tempo": 0.96,
  "rules": {
    "objective": "Four warp threads stretch across the loom and the pattern row shows which threads pass over and which pass under. Each thread pad flips only its own thread, so build the exact over-under row, then throw the shuttle through the ring to weave it and get a new pattern. Reach 12 points before the 100 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the loom layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D loom map geometry in the three.js scene, 3 obstacles, tick 101 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 100 s.",
    "special": "Binary pattern building: four independent toggles must match a shown row exactly, one flipped thread ruins the weave.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011142-snake-loom-warp-pattern",
    "🧵 Snake Loom Warp Pattern",
    "Toggle warp threads over and under to match the pattern row.",
    101,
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
