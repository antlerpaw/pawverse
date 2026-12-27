// New era handcrafted per-mode rules file, swarm batch 26 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011282-snake-dyer-madder-dip-lift-air",
  "label": "🟥 Snake Dyer Madder Dip Lift Air",
  "family": "madderdips",
  "desc": "Dip, lift, air the madder wool. Three dips build the red, never two dips in a row.",
  "tempo": 1.02,
  "rules": {
    "objective": "A dyer works madder red into wool by dipping, lifting and airing, three full cycles before the colour holds. Dipping twice without airing shocks the vat and the red goes brown.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D madderdips map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "DIP LIFT AIR, three cycles per skein: each AIR completes one dip, and the red deepens every cycle. Any step out of order browns the skein and resets it. Round two dyes more skeins.",
    "study": "New mechanic, no variant and no reskin, swarm batch 26 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Vat steaming",
      "hint": "Vat steaming - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "First dip",
      "hint": "First dip - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Lifted and aired",
      "hint": "Lifted and aired - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Red holds",
      "hint": "Red holds - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "madderdips",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011282-snake-dyer-madder-dip-lift-air",
    "🟥 Snake Dyer Madder Dip Lift Air",
    "Dip, lift, air the madder wool. Three dips build the red, never two dips in a row.",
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
