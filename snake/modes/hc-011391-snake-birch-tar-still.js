// New era handcrafted per-mode rules file, swarm batch 44 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011391-snake-birch-tar-still",
  "label": "✨ Snake Birch Tar Still",
  "family": "birchtar",
  "desc": "Peel the bark, pack the retort, fire it slow, draw the black tar.",
  "tempo": 0.98,
  "rules": {
    "objective": "Birch tar is dry distilled: bark packed airtight in a retort sweats black tar when heated from outside, and the snake head is the tar burner. Peel three bark sheets, pack them tight into the retort, fire the outside slow, then draw the tar from the spout. Firing an unpacked retort burns bark to ash, and drawing before the fire runs gives only sour water.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D birchtar map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "BIRCH TAR: PEEL strips one bark sheet. PACK loads one sheet into the retort. FIRE needs three packed sheets or the bark ashes. DRAW banks black tar and spills sour water.",
    "study": "New mechanic, no variant and no reskin, swarm batch 44 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Bark peeled",
      "hint": "Bark peeled - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Retort packed",
      "hint": "Retort packed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Fire lit slow",
      "hint": "Fire lit slow - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Tar drawn",
      "hint": "Tar drawn - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "birchtar",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011391-snake-birch-tar-still",
    "✨ Snake Birch Tar Still",
    "Peel the bark, pack the retort, fire it slow, draw the black tar.",
    102,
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
