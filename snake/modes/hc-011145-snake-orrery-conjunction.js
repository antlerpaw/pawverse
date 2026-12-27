// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011145-snake-orrery-conjunction",
  "label": "🪐 Snake Orrery Conjunction",
  "family": "orrery",
  "desc": "Nudge three clockwork planets into one conjunction line.",
  "tempo": 1.06,
  "rules": {
    "objective": "Three brass planets circle the orrery sun at three different gear ratios, so their phases drift apart on their own. Each planet pad advances only its own planet by one notch, and the ghost line shows where the conjunction must form. Nudge the planets until all three sit on the line together, then enter the confirm ring before the gears carry them apart again. Reach 12 points before the 105 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the orrery layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D orrery map geometry in the three.js scene, 3 obstacles, tick 95 ms, flags 17 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 105 s.",
    "special": "Phase alignment of three independently rotating bodies: every nudge helps one planet and time hurts the other two.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011145-snake-orrery-conjunction",
    "🪐 Snake Orrery Conjunction",
    "Nudge three clockwork planets into one conjunction line.",
    95,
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
