// New era handcrafted per-mode rules file, swarm 2026-12-27 21:24.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011265-snake-charcoal-clamp-burn",
  "label": "🔥 Snake Charcoal Clamp Burn",
  "family": "charcoalclamp",
  "desc": "The earth clamp smoulders for days, vents opened and sealed to steer the burn.",
  "tempo": 1.06,
  "rules": {
    "objective": "A charcoal clamp is a mound of billets sealed under turf and earth, lit at the centre and left to smoulder without flame for days. The burner opens vent holes on the side the burn must travel toward and seals the rest with wet earth, reading smoke colour to judge the heart. One open vent too many and the clamp flares and burns to ash, deer warming themselves downwind.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D charcoalclamp map geometry in the three.js scene, 5 obstacles, tick 106 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "SEAL, then VENT only while the smoke band is in the pale window, then RAKE the finished edge: venting outside the window flares the clamp and resets the cycle. Each full cycle chars one ring of billets. Round two chars more rings.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:24. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Stack the billets",
      "hint": "Stack the billets - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Seal with turf",
      "hint": "Seal with turf - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Read the smoke",
      "hint": "Read the smoke - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Vent in the window",
      "hint": "Vent in the window - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Rake out charcoal",
      "hint": "Rake out charcoal - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "charcoalclamp",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011265-snake-charcoal-clamp-burn",
    "🔥 Snake Charcoal Clamp Burn",
    "The earth clamp smoulders for days, vents opened and sealed to steer the burn.",
    106,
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
