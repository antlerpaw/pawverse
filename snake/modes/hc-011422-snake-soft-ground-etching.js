// New era handcrafted per-mode rules file, swarm batch 49 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011422-snake-soft-ground-etching",
  "label": "✨ Snake Soft-Ground Etching",
  "family": "softground",
  "desc": "Roll the soft ground, press the texture, lift the sheet, bite the crayon line.",
  "tempo": 0.97,
  "rules": {
    "objective": "Soft ground stays tacky like wax, so pressing paper, lace or leaves into it lifts ground away exactly where the texture touched, and acid bites a crayon-soft line. Roll three ground coats, press the texture in, lift the sheet straight up, then bite. Lifting before pressing leaves a blank, and dragging the sheet smears the image sideways.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D softground map geometry in the three.js scene, 5 obstacles, tick 103 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.97, clock 120 s.",
    "special": "SOFTGROUND: ROLL starts the work. PRESS needs three roll plays first. LIFT only counts after three press plays, wrong order resets the stage. BITE banks the round, two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 49 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Ground rolled",
      "hint": "Ground rolled - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Texture pressed",
      "hint": "Texture pressed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Sheet lifted",
      "hint": "Sheet lifted - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Line bitten",
      "hint": "Line bitten - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "softground",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011422-snake-soft-ground-etching",
    "✨ Snake Soft-Ground Etching",
    "Roll the soft ground, press the texture, lift the sheet, bite the crayon line.",
    103,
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
