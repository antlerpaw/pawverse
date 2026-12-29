// New era handcrafted per-mode rules file, swarm batch 57 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011470-snake-magnetometer-torsion-fibre",
  "label": "✨ Snake Magnetometer Torsion Fibre",
  "family": "magnetometer",
  "desc": "Zero the fibre, twist the head, let it swing, read the field.",
  "tempo": 1.0,
  "rules": {
    "objective": "A torsion magnetometer hangs a magnet on a fine fibre; twisting the head until the magnet returns to its mark measures the field by the twist, but a swinging magnet must settle first.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D magnetometer map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "MAGNETOMETER: ZERO x1 TWIST x2 SETTLE x1 FIELD x1. ZERO REFUSED - IRON NEARBY. SETTLE CLAIMED WHILE SWINGING. READ THE TWIST BACKWARDS. Two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 57 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Fibre Zeroed Still",
      "hint": "Fibre Zeroed Still - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Head Twisted Slow",
      "hint": "Head Twisted Slow - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Swing Settled Down",
      "hint": "Swing Settled Down - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Field Read True",
      "hint": "Field Read True - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "magnetometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011470-snake-magnetometer-torsion-fibre",
    "✨ Snake Magnetometer Torsion Fibre",
    "Zero the fibre, twist the head, let it swing, read the field.",
    98,
    5,
    2,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
