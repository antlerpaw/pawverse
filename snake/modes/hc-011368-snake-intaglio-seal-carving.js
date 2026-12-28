// New era handcrafted per-mode rules file, swarm batch 40 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011368-snake-intaglio-seal-carving",
  "label": "✨ Snake Intaglio Seal Carving",
  "family": "intaglio",
  "desc": "Sketch it reversed, cut it deep, proof in wax, polish the stone.",
  "tempo": 1.02,
  "rules": {
    "objective": "A carnelian blank waits and the snake head is the wheel. Sketch the design reversed, because a seal prints its mirror, cut three depths from outline to deepest shadow, proof it in warm wax to read the print, then polish the stone. Cutting the sketch unreversed makes a seal that signs backwards, and polishing before proofing rounds the letters.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D intaglio map geometry in the three.js scene, 5 obstacles, tick 99 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "INTAGLIO: SKETCH draws one reversed line, CUT sinks one depth. PROOF needs three depths or the wax reads blank. POLISH banks a proofed seal and rounds an unproofed one illegible.",
    "study": "New mechanic, no variant and no reskin, swarm batch 40 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Sketch reversed",
      "hint": "Sketch reversed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Depths cut",
      "hint": "Depths cut - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Wax proofed",
      "hint": "Wax proofed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Stone polished",
      "hint": "Stone polished - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "intaglio",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011368-snake-intaglio-seal-carving",
    "✨ Snake Intaglio Seal Carving",
    "Sketch it reversed, cut it deep, proof in wax, polish the stone.",
    99,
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
