// New era handcrafted per-mode rules file, swarm batch 41 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011372-snake-batik-wax-resist-crackle",
  "label": "✨ Snake Batik Wax Resist Crackle",
  "family": "batik",
  "desc": "Draw the wax line, dye the cloth, crackle the wax, boil it clean.",
  "tempo": 1.04,
  "rules": {
    "objective": "A canting of hot wax waits and the snake head is the wax pen. Draw three wax lines where the cloth must resist the dye, dip the cloth so colour takes everywhere else, crackle the cooled wax so fine veins drink a second tone, then boil the wax out clean. Crackling before three dye dips veins bare cloth at random, and boiling before the crackle strips the resist with nothing to show.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D batik map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "BATIK: WAX draws one resist line. DYE dips one waxed cloth. CRACKLE needs three dips or the veins flood bare cloth. BOIL banks a crackled cloth and strips an uncrackled one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 41 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Wax drawn",
      "hint": "Wax drawn - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Cloth dyed",
      "hint": "Cloth dyed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Wax crackled",
      "hint": "Wax crackled - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Wax boiled out",
      "hint": "Wax boiled out - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "batik",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011372-snake-batik-wax-resist-crackle",
    "✨ Snake Batik Wax Resist Crackle",
    "Draw the wax line, dye the cloth, crackle the wax, boil it clean.",
    98,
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
