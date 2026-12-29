// New era handcrafted per-mode rules file, swarm batch 52 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011439-snake-praxinoscope-mirror-drum",
  "label": "✨ Snake Praxinoscope Mirror Drum",
  "family": "praxinoscope",
  "desc": "Lay the picture strip, build the mirror prism, spin the drum, watch it move.",
  "tempo": 1.08,
  "rules": {
    "objective": "A praxinoscope replaces the zoetrope slits with a prism of mirrors at the centre of the drum: a strip of drawings lines the inner wall, each mirror reflects one drawing, and as the drum turns the reflections step from mirror to mirror so the picture moves bright and clear, with no slits to look through. The strip frames and the mirror facets must be equal in number, because a missing facet makes the motion stutter at the same place every turn.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D praxinoscope map geometry in the three.js scene, 4 obstacles, tick 95 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 120 s.",
    "special": "PRAXINOSCOPE: STRIP lays the picture strip three times, PRISM sets the mirror facets twice, SPIN only turns a drum whose strip matches the prism, VIEW banks the motion, two rounds bank 3 bonus points. Setting mirrors over an empty drum resets the strip, viewing a still drum shows single frames.",
    "study": "New mechanic, no variant and no reskin, swarm batch 52 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Strip laid",
      "hint": "Strip laid - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Prism set",
      "hint": "Prism set - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Drum spinning",
      "hint": "Drum spinning - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Motion viewed",
      "hint": "Motion viewed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "praxinoscope",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011439-snake-praxinoscope-mirror-drum",
    "✨ Snake Praxinoscope Mirror Drum",
    "Lay the picture strip, build the mirror prism, spin the drum, watch it move.",
    95,
    4,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
