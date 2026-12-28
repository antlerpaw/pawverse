// New era handcrafted per-mode rules file, swarm batch 38 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011357-snake-mokume-gane-billet",
  "label": "🌊 Snake Mokume Gane Billet",
  "family": "mokume",
  "desc": "Stack the metal layers, weld the billet, twist the pattern, etch it open.",
  "tempo": 1.02,
  "rules": {
    "objective": "Copper and silver sheets alternate on the bench and the snake head is the clamp. Stack three layers, weld the billet solid, twist it so the layers fold into wood grain, and etch to reveal the pattern. Twisting an unwelded stack delaminates it, and etching an untwisted billet shows plain stripes.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D mokume map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "MOKUME: STACK three layers, WELD only a full stack. TWIST only a welded billet, twisting loose layers delaminates the stack to nothing. ETCH banks a twisted billet and refuses flat stripes.",
    "study": "New mechanic, no variant and no reskin, swarm batch 38 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Layers stacked",
      "hint": "Layers stacked - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Billet welded",
      "hint": "Billet welded - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Pattern twisted",
      "hint": "Pattern twisted - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Etched open",
      "hint": "Etched open - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "mokume",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011357-snake-mokume-gane-billet",
    "🌊 Snake Mokume Gane Billet",
    "Stack the metal layers, weld the billet, twist the pattern, etch it open.",
    102,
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
