// New era handcrafted per-mode rules file, swarm batch 47 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011409-snake-suminagashi-ink-float",
  "label": "✨ Snake Suminagashi Ink Float",
  "family": "suminagashi",
  "desc": "Float the ink, breathe it open, lay the paper, lift the rings.",
  "tempo": 0.98,
  "rules": {
    "objective": "Suminagashi floats concentric ink rings on still water and breathes them into marbled currents before paper takes the print, and the snake head is the breath. Float three ink rings, breathe them open, lay the paper, then lift the print. Breathing on bare water scatters nothing, and lifting early smears the rings into mud.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D suminagashi map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "SUMINAGASHI: FLOAT rings one ink circle. BREATHE opens one ring set. LAY needs three breathed sets or the paper takes blank water. LIFT banks a marbled sheet and smears an early print.",
    "study": "New mechanic, no variant and no reskin, swarm batch 47 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Ink floated",
      "hint": "Ink floated - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Rings breathed open",
      "hint": "Rings breathed open - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Paper laid",
      "hint": "Paper laid - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Print lifted",
      "hint": "Print lifted - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "suminagashi",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011409-snake-suminagashi-ink-float",
    "✨ Snake Suminagashi Ink Float",
    "Float the ink, breathe it open, lay the paper, lift the rings.",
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
