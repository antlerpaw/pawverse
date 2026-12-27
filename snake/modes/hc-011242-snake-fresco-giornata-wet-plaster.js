// New era handcrafted per-mode rules file, swarm 2026-12-27 19:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011242-snake-fresco-giornata-wet-plaster",
  "label": "🎨 Snake Fresco Giornata Wet Plaster",
  "family": "frescogiornata",
  "desc": "Pigment binds only while the lime is wet: one day, one patch.",
  "tempo": 0.96,
  "rules": {
    "objective": "Buon fresco paints pigment in water onto wet lime plaster, and as the plaster carbonates it locks the colour into stone. The catch is the giornata: only as much plaster as can be painted in one day may be laid, because pigment on dried plaster merely sits on the surface and flakes. Lay too much and the far edge dries before your brush arrives; lay too little and seams multiply across the wall. The second giornata is larger, in drier air.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D frescogiornata map geometry in the three.js scene, 4 obstacles, tick 110 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "Wet plaster window: patch size against drying speed, pigment only binds while wet.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 19:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Slake and spread the intonaco",
      "hint": "Slake and spread the intonaco - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Size the giornata to the day",
      "hint": "Size the giornata to the day - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Sketch into the wet lime",
      "hint": "Sketch into the wet lime - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Paint before carbonation",
      "hint": "Paint before carbonation - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Cut the seam at the contour",
      "hint": "Cut the seam at the contour - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "frescogiornata",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011242-snake-fresco-giornata-wet-plaster",
    "🎨 Snake Fresco Giornata Wet Plaster",
    "Pigment binds only while the lime is wet: one day, one patch.",
    110,
    4,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
