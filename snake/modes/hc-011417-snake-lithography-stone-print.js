// New era handcrafted per-mode rules file, swarm batch 48 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011417-snake-lithography-stone-print",
  "label": "✨ Snake Lithography Stone Print",
  "family": "lithostone",
  "desc": "Grain the stone, draw in grease, etch with gum, roll and print.",
  "tempo": 0.96,
  "rules": {
    "objective": "Lithography draws with greasy crayon on grained limestone, etches the stone with gum arabic so ink sticks only to the drawing, and prints from the flat surface, and the snake head is the ink roller. Grain three stone faces, draw the image, etch the gum, then roll ink and pull the print. Drawing on ungrained stone slides off, and printing unetched stone inks the whole slab black.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D lithostone map geometry in the three.js scene, 5 obstacles, tick 103 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "LITHOSTONE: GRAIN levels one stone face. DRAW lays one greasy passage. ETCH needs three drawn passages or gum washes the image away. PRINT banks a clean impression and blacks an unetched stone.",
    "study": "New mechanic, no variant and no reskin, swarm batch 48 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Stone grained",
      "hint": "Stone grained - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Image drawn",
      "hint": "Image drawn - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Gum etched",
      "hint": "Gum etched - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Print pulled",
      "hint": "Print pulled - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "lithostone",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011417-snake-lithography-stone-print",
    "✨ Snake Lithography Stone Print",
    "Grain the stone, draw in grease, etch with gum, roll and print.",
    103,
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
