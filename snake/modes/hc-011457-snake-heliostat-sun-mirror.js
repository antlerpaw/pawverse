// New era handcrafted per-mode rules file, swarm batch 55 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011457-snake-heliostat-sun-mirror",
  "label": "✨ Snake Heliostat Sun Mirror",
  "family": "heliostat",
  "desc": "Polish the mirror, bisect the angle, track the sun, hold the beam.",
  "tempo": 1.08,
  "rules": {
    "objective": "A heliostat keeps a reflected sunbeam fixed on one target all day: a clockwork drive turns the mirror at half the sun's apparent rate, because reflection doubles the mirror's own turn. Set the mirror flat to the sun and the beam walks off the target within minutes.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D heliostat map geometry in the three.js scene, 4 obstacles, tick 94 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 120 s.",
    "special": "HELIOSTAT: POLISH clears the mirror face, BISECT only halves a polished angle, TRACK starts the half-rate clockwork, BEAM banks the held spot set true, two rounds bank 3 bonus points. Tracking before bisecting sweeps the beam across the yard, holding untracked lets the sun walk away.",
    "study": "New mechanic, no variant and no reskin, swarm batch 55 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Mirror polished",
      "hint": "Mirror polished - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Angle bisected",
      "hint": "Angle bisected - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Sun tracked",
      "hint": "Sun tracked - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Beam held",
      "hint": "Beam held - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "heliostat",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011457-snake-heliostat-sun-mirror",
    "✨ Snake Heliostat Sun Mirror",
    "Polish the mirror, bisect the angle, track the sun, hold the beam.",
    94,
    4,
    16,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
