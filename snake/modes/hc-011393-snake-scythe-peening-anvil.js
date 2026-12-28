// New era handcrafted per-mode rules file, swarm batch 44 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011393-snake-scythe-peening-anvil",
  "label": "✨ Snake Scythe Peening Anvil",
  "family": "scythepeen",
  "desc": "Wet the blade, peen the edge thin, hone it keen, mow the swath.",
  "tempo": 0.96,
  "rules": {
    "objective": "A scythe edge is peened, not ground: hammering on a small anvil draws the steel thin, then a whetstone hones it, and the snake head is the mower. Wet three blade sections, peen each edge thin without cracking it, hone the wire edge away, then mow a clean swath. Honing an unpeened edge polishes a blunt blade, and mowing before honing tears grass instead of cutting it.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D scythepeen map geometry in the three.js scene, 5 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 120 s.",
    "special": "SCYTHE PEEN: WET dampens one blade section. PEEN draws one edge thin. HONE needs three peened edges or it polishes blunt steel. MOW banks a clean swath and tears grass.",
    "study": "New mechanic, no variant and no reskin, swarm batch 44 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Blade wetted",
      "hint": "Blade wetted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Edge peened thin",
      "hint": "Edge peened thin - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Edge honed keen",
      "hint": "Edge honed keen - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Swath mown",
      "hint": "Swath mown - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "scythepeen",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011393-snake-scythe-peening-anvil",
    "✨ Snake Scythe Peening Anvil",
    "Wet the blade, peen the edge thin, hone it keen, mow the swath.",
    104,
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
