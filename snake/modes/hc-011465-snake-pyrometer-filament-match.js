// New era handcrafted per-mode rules file, swarm batch 56 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011465-snake-pyrometer-filament-match",
  "label": "✨ Snake Pyrometer Filament Match",
  "family": "pyrometer",
  "desc": "Sight the furnace, dim the filament, match the glow, read the heat.",
  "tempo": 1.08,
  "rules": {
    "objective": "An optical pyrometer measures a furnace too hot to touch by matching a lamp filament against the glowing target: when the filament vanishes into the background brightness, its calibrated current gives the temperature, and matching too bright overshoots.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pyrometer map geometry in the three.js scene, 7 obstacles, tick 92 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 120 s.",
    "special": "PYROMETER: SIGHT x1 DIM x2 MATCH x1 HEAT x1. SIGHT REFUSED - LENS SMOKED. MATCHED A FILAMENT STILL BRIGHT. READ THE LAMP, NOT THE FURNACE. Two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 56 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Furnace In The Sights",
      "hint": "Furnace In The Sights - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Filament Dimmed To The Glow",
      "hint": "Filament Dimmed To The Glow - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Filament Vanished True",
      "hint": "Filament Vanished True - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Temperature Read Honest",
      "hint": "Temperature Read Honest - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "pyrometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011465-snake-pyrometer-filament-match",
    "✨ Snake Pyrometer Filament Match",
    "Sight the furnace, dim the filament, match the glow, read the heat.",
    92,
    7,
    32,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
