// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011164-snake-choir-chord-stack",
  "label": "🎶 Snake Choir Chord Stack",
  "family": "choir",
  "desc": "Stack root, third and fifth in any order, dodge the dissonant trap.",
  "tempo": 1.02,
  "rules": {
    "objective": "Build the choir chord by visiting ROOT, THIRD and FIFTH pads in any order you like, each exactly once. The fourth pad is a dissonant trap note that scatters the choir and empties the stack. Repeating a note you already hold does nothing. With all three voices sounding, step on RESOLVE to land the chord. Land two chords. Reach 12 points before the 100 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the choir layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D choir map geometry in the three.js scene, 3 obstacles, tick 99 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 100 s.",
    "special": "Set completion harmony: order is free but duplicates do not count, one trap note voids the set, and a resolve step banks it.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011164-snake-choir-chord-stack",
    "🎶 Snake Choir Chord Stack",
    "Stack root, third and fifth in any order, dodge the dissonant trap.",
    99,
    3,
    1,
    1,
    1,
    0,
    100,
    12,
    0
  ]
};
