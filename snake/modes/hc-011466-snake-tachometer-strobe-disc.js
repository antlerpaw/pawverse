// New era handcrafted per-mode rules file, swarm batch 56 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011466-snake-tachometer-strobe-disc",
  "label": "✨ Snake Tachometer Strobe Disc",
  "family": "tachometer",
  "desc": "Mark the shaft, flash the strobe, freeze the mark, count the speed.",
  "tempo": 1.1,
  "rules": {
    "objective": "A stroboscopic tachometer flashes light at a known rate onto a marked spinning shaft; when the mark stands still the flash rate equals the rotation rate, but it also freezes at exact multiples, so the true speed is the highest rate that still freezes one mark.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tachometer map geometry in the three.js scene, 6 obstacles, tick 90 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.1, clock 120 s.",
    "special": "TACHOMETER: MARK x1 FLASH x2 FREEZE x1 SPEED x1. MARK REFUSED - SHAFT GREASY. FREEZE CLAIMED ON A BLUR. COUNTED A MULTIPLE AS THE SPEED. Two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 56 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Shaft Marked White",
      "hint": "Shaft Marked White - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Strobe Flashing Even",
      "hint": "Strobe Flashing Even - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Mark Frozen Still",
      "hint": "Mark Frozen Still - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "True Speed Counted",
      "hint": "True Speed Counted - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "tachometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011466-snake-tachometer-strobe-disc",
    "✨ Snake Tachometer Strobe Disc",
    "Mark the shaft, flash the strobe, freeze the mark, count the speed.",
    90,
    6,
    1,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
