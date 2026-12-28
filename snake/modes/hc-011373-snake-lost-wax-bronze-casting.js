// New era handcrafted per-mode rules file, swarm batch 41 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011373-snake-lost-wax-bronze-casting",
  "label": "✨ Snake Lost Wax Bronze Casting",
  "family": "lostwax",
  "desc": "Model the wax, invest the mould, burn the wax out, pour the bronze.",
  "tempo": 0.98,
  "rules": {
    "objective": "A bronze figure begins as wax and the snake head is the modelling tool. Model three wax figures with sprues and vents, invest each in a ceramic shell coat by coat, burn the wax out so only the hollow mould remains, then pour bronze into the empty cavity. Pouring before burnout meets wax and steam and cracks the shell, and investing bare air leaves nothing to cast.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D lostwax map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "LOSTWAX: MODEL shapes one wax figure. INVEST coats one modelled figure. BURNOUT needs three invested figures or the shell cracks empty. POUR banks a burnt out mould and steams a wax filled one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 41 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Wax modelled",
      "hint": "Wax modelled - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Shell invested",
      "hint": "Shell invested - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Wax burnt out",
      "hint": "Wax burnt out - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Bronze poured",
      "hint": "Bronze poured - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "lostwax",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011373-snake-lost-wax-bronze-casting",
    "✨ Snake Lost Wax Bronze Casting",
    "Model the wax, invest the mould, burn the wax out, pour the bronze.",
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
