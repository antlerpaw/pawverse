// New era handcrafted per-mode rules file, hourly swarm 2026-12-27 14:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011202-snake-harmonic-overtone-stack",
  "label": "🎻 Snake Harmonic Overtone Stack",
  "family": "harmonics",
  "desc": "Touch the string at its nodes, half, third, quarter, to ring the asked overtone.",
  "tempo": 1.02,
  "rules": {
    "objective": "One long string stretches across the arena and touching it lightly at a node, halfway, a third, a quarter, kills the fundamental and rings that harmonic instead. The score asks for an overtone sequence, for example the octave then the fifth above it, and you stand on the node pad that produces each: 1/2 for the octave, 1/3 for the fifth, 1/4 for the double octave, 1/5 for the major third. Touch the wrong node and the string buzzes dead, the sequence restarts. Ring two sequences clean to bank the layer. Reach 12 points before the 120 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D harmonics map geometry in the three.js scene, 2 obstacles, tick 99 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "Node fraction mapping: positions on a string map to pitches by integer division, a physics code to decode.",
    "study": "New mechanic, no variant and no reskin, hourly swarm batch 2026-12-27 14:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011202-snake-harmonic-overtone-stack",
    "🎻 Snake Harmonic Overtone Stack",
    "Touch the string at its nodes, half, third, quarter, to ring the asked overtone.",
    99,
    2,
    32,
    1,
    1,
    0,
    120,
    12,
    0
  ]
};
