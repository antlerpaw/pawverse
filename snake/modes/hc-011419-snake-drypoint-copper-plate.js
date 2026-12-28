// New era handcrafted per-mode rules file, swarm batch 49 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011419-snake-drypoint-copper-plate",
  "label": "✨ Snake Drypoint Copper Plate",
  "family": "drypoint",
  "desc": "Bevel the plate, raise the burr, wipe the surface, pull the velvet proof.",
  "tempo": 1.04,
  "rules": {
    "objective": "Drypoint scratches copper directly with a needle and throws up a fragile burr that holds ink like velvet. Bevel three plate edges, scratch the line so the burr rises, wipe the surface but never the burr, then pull the proof. Wiping before scratching polishes nothing, and pulling an unwiped plate floods the image black.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D drypoint map geometry in the three.js scene, 5 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "DRYPOINT: BEVEL starts the work. SCRATCH needs three bevel plays first. WIPE only counts after three scratch plays, wrong order resets the stage. PULL banks the round, two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 49 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Plate bevelled",
      "hint": "Plate bevelled - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Burr raised",
      "hint": "Burr raised - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Surface wiped",
      "hint": "Surface wiped - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Velvet proof pulled",
      "hint": "Velvet proof pulled - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "drypoint",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011419-snake-drypoint-copper-plate",
    "✨ Snake Drypoint Copper Plate",
    "Bevel the plate, raise the burr, wipe the surface, pull the velvet proof.",
    96,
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
