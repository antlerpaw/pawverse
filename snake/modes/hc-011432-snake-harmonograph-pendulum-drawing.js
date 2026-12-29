// New era handcrafted per-mode rules file, swarm batch 51 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011432-snake-harmonograph-pendulum-drawing",
  "label": "✨ Snake Harmonograph Pendulum Drawing",
  "family": "harmonograph",
  "desc": "Tune both pendulums, swing the table, ink the spiral, lift the pen.",
  "tempo": 0.98,
  "rules": {
    "objective": "A harmonograph draws with two swinging pendulums at once: one carries the drawing table, the other carries the pen arm, and the ink traces a Lissajous spiral that decays as both swings die down. Tune the pendulum lengths to a whole-number ratio first, because an untuned pair draws a scribble, and the pen must touch only while both still swing.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D harmonograph map geometry in the three.js scene, 4 obstacles, tick 101 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "HARMONOGRAPH: TUNE sets both pendulum lengths, SWING starts the table three times, INK only lowers the pen onto a swinging table, LIFT banks the spiral, two rounds bank 3 bonus points. Swinging untuned resets the count, inking a still table blots the sheet.",
    "study": "New mechanic, no variant and no reskin, swarm batch 51 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Pendulums tuned",
      "hint": "Pendulums tuned - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Table swinging",
      "hint": "Table swinging - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Spiral inked",
      "hint": "Spiral inked - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Pen lifted",
      "hint": "Pen lifted - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "harmonograph",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011432-snake-harmonograph-pendulum-drawing",
    "✨ Snake Harmonograph Pendulum Drawing",
    "Tune both pendulums, swing the table, ink the spiral, lift the pen.",
    101,
    4,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
