// New era handcrafted per-mode rules file, swarm batch 35 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011338-snake-cold-frame-hardening",
  "label": "🪟 Snake Cold Frame Hardening",
  "family": "coldframe",
  "desc": "Sow the frame, cover it, vent the heat twice, harden seedlings off.",
  "tempo": 0.96,
  "rules": {
    "objective": "The snake is the cold frame keeper hardening seedlings for the open garden. Rows are sown, the glass lid is closed to trap warmth, then the lid is vented twice to let excess heat escape before the seedlings face full weather. A third vent chills them back to the start.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D coldframe map geometry in the three.js scene, 7 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "COLDFRAME: SOW first. COVER needs sown rows and traps heat. VENT needs the lid on and lets heat out twice, a third vent chills the rows. HARDEN banks only after two vents.",
    "study": "New mechanic, no variant and no reskin, swarm batch 35 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Frame sown",
      "hint": "Frame sown - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Lid covered",
      "hint": "Lid covered - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Heat vented twice",
      "hint": "Heat vented twice - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Seedlings hardened",
      "hint": "Seedlings hardened - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "coldframe",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011338-snake-cold-frame-hardening",
    "🪟 Snake Cold Frame Hardening",
    "Sow the frame, cover it, vent the heat twice, harden seedlings off.",
    106,
    7,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
