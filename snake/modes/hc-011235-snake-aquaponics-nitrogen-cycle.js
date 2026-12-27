// New era handcrafted per-mode rules file, swarm 2026-12-27 18:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011235-snake-aquaponics-nitrogen-cycle",
  "label": "🐟 Snake Aquaponics Nitrogen Cycle",
  "family": "aquaponics",
  "desc": "Fish feed plants, bacteria guard the fish.",
  "tempo": 1.02,
  "rules": {
    "objective": "Fish waste is ammonia, bacteria convert ammonia to nitrite and nitrite to nitrate, and plants strip nitrate as fertiliser: feed too much and ammonia spikes before the bacteria colony can grow, harvest too many plants and nitrate climbs, starve the fish and the whole loop stalls. The second system adds hungry fruiting plants that demand more nitrate.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D aquaponics map geometry in the three.js scene, 5 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "Nitrogen loop: feed, bacteria and plant uptake must stay in step or ammonia poisons the tank.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 18:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Feed the fish",
      "hint": "Feed the fish - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Grow ammonia bacteria",
      "hint": "Grow ammonia bacteria - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Grow nitrite bacteria",
      "hint": "Grow nitrite bacteria - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Let plants strip nitrate",
      "hint": "Let plants strip nitrate - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Test the water clear",
      "hint": "Test the water clear - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "aquaponics",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011235-snake-aquaponics-nitrogen-cycle",
    "🐟 Snake Aquaponics Nitrogen Cycle",
    "Fish feed plants, bacteria guard the fish.",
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
