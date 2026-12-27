// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011149-snake-cartographer-triangulation",
  "label": "🧭 Snake Cartographer Triangulation",
  "family": "triangulate",
  "desc": "Take bearings from three survey towers and stand on the triangulated point.",
  "tempo": 0.96,
  "rules": {
    "objective": "A lost paw marker hides somewhere on the survey plain. Visit each of the three survey tower pads to take a bearing: a glowing sight line shoots from that tower through the hidden point. One bearing is only a line, two cross at a guess, three confirm it. When all three bearings are taken the triangulated point lights up as a ring, stand in it to plant the flag. Reach 12 points before the 105 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the triangulate layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D triangulate map geometry in the three.js scene, 3 obstacles, tick 101 ms, flags 17 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 105 s.",
    "special": "Information gathering mechanic: the target is invisible until three separate observation posts have each contributed a bearing line.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011149-snake-cartographer-triangulation",
    "🧭 Snake Cartographer Triangulation",
    "Take bearings from three survey towers and stand on the triangulated point.",
    101,
    3,
    17,
    1,
    1,
    0,
    105,
    12,
    0
  ]
};
