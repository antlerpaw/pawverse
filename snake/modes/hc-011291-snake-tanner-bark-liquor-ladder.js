// New era handcrafted per-mode rules file, swarm batch 27 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011291-snake-tanner-bark-liquor-ladder",
  "label": "🟫 Snake Tanner Bark Liquor Ladder",
  "family": "barkliquor",
  "desc": "Climb the bark liquor strengths one step at a time, soak between.",
  "tempo": 0.96,
  "rules": {
    "objective": "Hides move through bark liquor pits from weak to strong, one strength at a time, with a soak in plain water between every step. Skipping a strength shocks the grain and the hide goes back to the start.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D barkliquor map geometry in the three.js scene, 5 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "LIQUOR LADDER: WEAK, then SOAK, then MID, then SOAK, then STRONG, then SOAK to finish. Jumping a strength or skipping the soak resets the hide. Round two tans five hides on the same ladder.",
    "study": "New mechanic, no variant and no reskin, swarm batch 27 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Hide limed",
      "hint": "Hide limed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Weak liquor",
      "hint": "Weak liquor - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Soak between",
      "hint": "Soak between - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Grain tanned",
      "hint": "Grain tanned - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "barkliquor",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011291-snake-tanner-bark-liquor-ladder",
    "🟫 Snake Tanner Bark Liquor Ladder",
    "Climb the bark liquor strengths one step at a time, soak between.",
    96,
    5,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
