// New era handcrafted per-mode rules file, swarm batch 37 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011347-snake-kumihimo-braid-stand",
  "label": "🪢 Snake Kumihimo Braid Stand",
  "family": "kumihimo",
  "desc": "Wind two bobbins, cross the cords, tighten the braid, take the cord.",
  "tempo": 1.0,
  "rules": {
    "objective": "The snake is the kumihimo braider working cords on a round marudai stand. Two bobbins are wound first, the cords are crossed over the mirror, the braid is tightened down the centre hole, then the finished cord is taken off. A third bobbin wound tangles every cord, crossing twice undoes the cross, and tightening before the cross slackens a wound bobbin.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D kumihimo map geometry in the three.js scene, 7 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "KUMIHIMO: WIND two bobbins, a third tangles the cords. CROSS needs both bobbins, crossing again undoes it. TIGHTEN needs the cross, early tightening slackens a bobbin. TAKE only lifts a tightened braid.",
    "study": "New mechanic, no variant and no reskin, swarm batch 37 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Bobbins wound",
      "hint": "Bobbins wound - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Cords crossed",
      "hint": "Cords crossed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Braid tightened",
      "hint": "Braid tightened - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Cord taken",
      "hint": "Cord taken - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "kumihimo",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011347-snake-kumihimo-braid-stand",
    "🪢 Snake Kumihimo Braid Stand",
    "Wind two bobbins, cross the cords, tighten the braid, take the cord.",
    102,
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
