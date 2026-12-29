// New era handcrafted per-mode rules file, swarm batch 55 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011458-snake-periscope-mirror-tube",
  "label": "✨ Snake Periscope Mirror Tube",
  "family": "periscope",
  "desc": "Align the top mirror, align the bottom, raise the tube, see over.",
  "tempo": 1.0,
  "rules": {
    "objective": "A periscope bends the line of sight twice with two mirrors at forty five degrees, so the eye stays hidden below while the top window looks over the wall. If either mirror is off its angle the two bends do not cancel and the view tilts or clips to a slit.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D periscope map geometry in the three.js scene, 6 obstacles, tick 98 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "PERISCOPE: TOP sets the upper mirror, BOTTOM only pairs with a true top, RAISE lifts the tube over the parapet, SEE banks the level view set true, two rounds bank 3 bonus points. Raising before pairing shows a tilted slit, seeing unraised stares at the wall.",
    "study": "New mechanic, no variant and no reskin, swarm batch 55 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Top mirror set",
      "hint": "Top mirror set - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Bottom paired",
      "hint": "Bottom paired - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Tube raised",
      "hint": "Tube raised - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "View level",
      "hint": "View level - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "periscope",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011458-snake-periscope-mirror-tube",
    "✨ Snake Periscope Mirror Tube",
    "Align the top mirror, align the bottom, raise the tube, see over.",
    98,
    6,
    8,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
