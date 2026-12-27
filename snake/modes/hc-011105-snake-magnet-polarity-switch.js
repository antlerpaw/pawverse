// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011105-snake-magnet-polarity-switch",
  "label": "🧲 Snake Magnet Polarity Switch",
  "family": "magnet",
  "desc": "Flip polarity on the switch pad, then herd the iron orbs home.",
  "tempo": 1.02,
  "rules": {
    "objective": "Three iron orbs roll on the 3D map and a horseshoe magnet tower watches the centre. The switch pad flips your polarity: in attract mode orbs near your head roll toward you, in repel mode they roll away. Herd an orb into the copper coil ring to bank it. The orbs do not care about your feelings, only about the sign of the field. Reach 11 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the magnet layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D magnet map geometry in the three.js scene, 5 obstacles, tick 94 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 90 s.",
    "special": "Push and pull are both tools: attract to gather, repel to shove an orb the last stretch into the coil, and flip mid-herd when an orb overshoots. Orbs roll through your tail harmlessly, the tail only kills you, which the orbs find very funny.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011105-snake-magnet-polarity-switch",
    "🧲 Snake Magnet Polarity Switch",
    "Flip polarity on the switch pad, then herd the iron orbs home.",
    94,
    5,
    16,
    1,
    1,
    0,
    90,
    11,
    0
  ]
};
