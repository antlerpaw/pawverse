// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011122-snake-spotlight-marks",
  "label": "🎭 Snake Spotlight Marks",
  "family": "spotlight",
  "desc": "Hold inside the moving spotlight until the audience applauds.",
  "tempo": 1.04,
  "rules": {
    "objective": "A theatre spotlight sweeps the stage floor in a slow circle. Stay inside the lit ring and hold your mark while it moves, until the applause meter fills. Reach 11 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the spotlight layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D spotlight map geometry in the three.js scene, 3 obstacles, tick 90 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 90 s.",
    "special": "Tracking a moving zone with a body that trails behind you: cutting corners leaves the light, following exactly tangles the tail. The mark moves, the actor adapts.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011122-snake-spotlight-marks",
    "🎭 Snake Spotlight Marks",
    "Hold inside the moving spotlight until the audience applauds.",
    90,
    3,
    8,
    1,
    1,
    0,
    90,
    11,
    0
  ]
};
