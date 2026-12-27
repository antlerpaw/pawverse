// New era handcrafted per-mode rules file, swarm 2026-12-27 21:24.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011267-snake-lime-kiln-draw",
  "label": "🪨 Snake Lime Kiln Draw",
  "family": "limekiln",
  "desc": "Limestone and coal charge the kiln top, quicklime drawn from the base.",
  "tempo": 1.04,
  "rules": {
    "objective": "A draw kiln burns continuously: limestone and coal are charged in layers at the top, the stone calcines as it sinks through the fire zone, and quicklime is drawn from doors at the base into barrows. Draw too soon and the core is still stone, wait too long and the lime overburns dead, while deer shelter from the heat shimmer behind the kiln wall.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D limekiln map geometry in the three.js scene, 6 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "CHARGE two layers, BURN through the count, then DRAW once: drawing before both charges and the burn are done pulls raw stone and resets the kiln. Overcharging a third layer chokes the draw. Round two draws more barrows.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:24. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Charge stone and coal",
      "hint": "Charge stone and coal - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Second layer on",
      "hint": "Second layer on - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Burn through",
      "hint": "Burn through - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Draw quicklime",
      "hint": "Draw quicklime - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Barrow it away",
      "hint": "Barrow it away - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "limekiln",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011267-snake-lime-kiln-draw",
    "🪨 Snake Lime Kiln Draw",
    "Limestone and coal charge the kiln top, quicklime drawn from the base.",
    108,
    6,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
