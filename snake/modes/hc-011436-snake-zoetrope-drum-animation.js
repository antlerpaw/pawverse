// New era handcrafted per-mode rules file, swarm batch 51 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011436-snake-zoetrope-drum-animation",
  "label": "✨ Snake Zoetrope Drum Animation",
  "family": "zoetrope",
  "desc": "Draw the frames, slot the drum, spin it steady, watch through the slits.",
  "tempo": 1.12,
  "rules": {
    "objective": "A zoetrope is a drum with a strip of drawings inside and slits cut in the wall above them: spin the drum and look through the slits, and each slit flash shows the next drawing, so the strip moves. Draw every frame of the strip first, because one blank frame makes the motion jump, and spin steady, since a wobbling drum smears the frames together.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D zoetrope map geometry in the three.js scene, 4 obstacles, tick 93 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.12, clock 120 s.",
    "special": "ZOETROPE: DRAW fills the strip four times, SLOT seats the strip in the drum, SPIN only animates a seated strip twice, WATCH banks the motion, two rounds bank 3 bonus points. Slotting an unfinished strip resets the drawing, watching a still drum shows single pictures.",
    "study": "New mechanic, no variant and no reskin, swarm batch 51 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Strip drawn",
      "hint": "Strip drawn - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Strip slotted",
      "hint": "Strip slotted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Drum spinning",
      "hint": "Drum spinning - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Motion watched",
      "hint": "Motion watched - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "zoetrope",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011436-snake-zoetrope-drum-animation",
    "✨ Snake Zoetrope Drum Animation",
    "Draw the frames, slot the drum, spin it steady, watch through the slits.",
    93,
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
