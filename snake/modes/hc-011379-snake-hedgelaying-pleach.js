// New era handcrafted per-mode rules file, swarm batch 42 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011379-snake-hedgelaying-pleach",
  "label": "✨ Snake Hedgelaying Pleach",
  "family": "hedgelaying",
  "desc": "Cut the pleach, lay the stem, stake the line, bind the top.",
  "tempo": 0.98,
  "rules": {
    "objective": "Old hawthorn stems are half cut and laid sideways to regrow as a living stock proof hedge, and the snake head is the billhook. Cut three pleaches leaving a living hinge, lay each stem along the line at the same angle, stake the laid stems upright, then bind the top with hazel. Staking before three stems are laid splits them, and binding loose pleaches snaps the hinge dead.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D hedgelaying map geometry in the three.js scene, 5 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "HEDGELAYING: PLEACH cuts one hinge. LAY lays one cut stem. STAKE needs three laid stems or it splits them. BIND banks a staked hedge and snaps a loose one.",
    "study": "New mechanic, no variant and no reskin, swarm batch 42 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Pleach cut",
      "hint": "Pleach cut - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Stems laid",
      "hint": "Stems laid - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Line staked",
      "hint": "Line staked - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Top bound",
      "hint": "Top bound - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "hedgelaying",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011379-snake-hedgelaying-pleach",
    "✨ Snake Hedgelaying Pleach",
    "Cut the pleach, lay the stem, stake the line, bind the top.",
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
