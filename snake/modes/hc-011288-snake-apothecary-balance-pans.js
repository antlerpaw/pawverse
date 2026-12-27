// New era handcrafted per-mode rules file, swarm batch 27 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011288-snake-apothecary-balance-pans",
  "label": "⚖️ Snake Apothecary Balance Pans",
  "family": "balancepans",
  "desc": "Load both apothecary pans, never let one side lead by more than one.",
  "tempo": 1.02,
  "rules": {
    "objective": "The apothecary beam hangs over two brass pans and the deer keep nosing the weights. Load left and right in turn so neither pan ever leads by more than one weight, then seal the dose.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D balancepans map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "BALANCE PANS: LEFT and RIGHT each add one weight, a lead of two tips the beam and spills both pans. Reach eight weights with the beam level, then SEAL. Sealing early or lopsided is refused with the reason shown.",
    "study": "New mechanic, no variant and no reskin, swarm batch 27 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Beam level",
      "hint": "Beam level - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Weights alternating",
      "hint": "Weights alternating - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Dose balanced",
      "hint": "Dose balanced - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Seal pressed",
      "hint": "Seal pressed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "balancepans",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011288-snake-apothecary-balance-pans",
    "⚖️ Snake Apothecary Balance Pans",
    "Load both apothecary pans, never let one side lead by more than one.",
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
