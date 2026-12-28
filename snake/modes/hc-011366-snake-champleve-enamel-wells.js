// New era handcrafted per-mode rules file, swarm batch 40 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011366-snake-champleve-enamel-wells",
  "label": "✨ Snake Champleve Enamel Wells",
  "family": "champleve",
  "desc": "Carve the wells, wash the powder, fill level, stone it back.",
  "tempo": 1.04,
  "rules": {
    "objective": "A copper plaque waits and the snake head is the graver. Carve three wells into the metal leaving walls between them, wash the enamel powder clean, fill each well a hair proud, fire, then stone the surface back until metal and glass sit level. Filling unwashed powder fires cloudy, and stoning before firing grinds the walls away.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D champleve map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "CHAMPLEVE: CARVE digs one well, WASH cleans one powder colour. FILL needs three washed colours or the firing clouds. STONE banks a fired plaque and grinds an unfired one to bare walls.",
    "study": "New mechanic, no variant and no reskin, swarm batch 40 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Wells carved",
      "hint": "Wells carved - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Powder washed",
      "hint": "Powder washed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Wells filled",
      "hint": "Wells filled - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Stoned level",
      "hint": "Stoned level - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "champleve",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011366-snake-champleve-enamel-wells",
    "✨ Snake Champleve Enamel Wells",
    "Carve the wells, wash the powder, fill level, stone it back.",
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
