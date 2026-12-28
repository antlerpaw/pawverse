// New era handcrafted per-mode rules file, swarm batch 52 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011441-snake-magic-lantern-slide-show",
  "label": "✨ Snake Magic Lantern Slide Show",
  "family": "magiclantern",
  "desc": "Paint the glass slide, light the lamp, focus the lens, throw the picture.",
  "tempo": 1.02,
  "rules": {
    "objective": "A magic lantern projects a painted glass slide onto a wall: a lamp and reflector throw light through the slide, and the lens at the front flips and enlarges the picture, so the slide goes in upside down to land right side up on the screen. The lamp must burn steady behind the condenser or the picture flickers and dims at the edges, and focusing means sliding the lens tube until the painted lines go sharp, never moving the screen.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D magiclantern map geometry in the three.js scene, 4 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "MAGIC LANTERN: SLIDE paints the glass twice, LAMP lights the burner, FOCUS only sharpens a lit lantern, SHOW banks the projection, two rounds bank 3 bonus points. Lighting an empty lantern resets the slide, showing unfocused throws a smear.",
    "study": "New mechanic, no variant and no reskin, swarm batch 52 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Slide painted",
      "hint": "Slide painted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Lamp lit",
      "hint": "Lamp lit - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Lens focused",
      "hint": "Lens focused - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Picture shown",
      "hint": "Picture shown - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "magiclantern",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011441-snake-magic-lantern-slide-show",
    "✨ Snake Magic Lantern Slide Show",
    "Paint the glass slide, light the lamp, focus the lens, throw the picture.",
    98,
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
