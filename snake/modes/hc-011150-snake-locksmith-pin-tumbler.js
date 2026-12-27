// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011150-snake-locksmith-pin-tumbler",
  "label": "🔐 Snake Locksmith Pin Tumbler",
  "family": "pintumbler",
  "desc": "Lift each lock pin to its shear line in binding order, never one notch too far.",
  "tempo": 1.02,
  "rules": {
    "objective": "A giant pin tumbler lock bars the gate. Only the glowing binding pin can be set: step on its pad to lift it one notch at a time until it clicks at the shear line, then the next pin binds. Lift a pin one notch too far and it oversets and drops back to zero, wasting the pick. Set all four pins in binding order to throw the bolt. Reach 12 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the pintumbler layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pintumbler map geometry in the three.js scene, 4 obstacles, tick 97 ms, flags 33 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 95 s.",
    "special": "Binding order mechanic: only one pin is live at a time and overshooting its exact height resets that pin.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011150-snake-locksmith-pin-tumbler",
    "🔐 Snake Locksmith Pin Tumbler",
    "Lift each lock pin to its shear line in binding order, never one notch too far.",
    97,
    4,
    33,
    1,
    1,
    0,
    95,
    12,
    0
  ]
};
