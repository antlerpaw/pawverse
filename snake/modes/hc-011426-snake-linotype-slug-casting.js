// New era handcrafted per-mode rules file, swarm batch 50 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011426-snake-linotype-slug-casting",
  "label": "✨ Snake Linotype Slug Casting",
  "family": "linotype",
  "desc": "Assemble matrices, cast the slug, trim the line, eject it true.",
  "tempo": 1.04,
  "rules": {
    "objective": "A linotype assembles brass matrices from the magazine into a line, wedges the spaces to justify it, casts a whole slug of type metal in one shot, trims the slug and ejects it into the galley while the matrices ride the distributor back home. Casting a short line squirts metal everywhere, and ejecting an untrimmed slug jams the elevator.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D linotype map geometry in the three.js scene, 5 obstacles, tick 97 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "LINOTYPE: MATRIX loads the assembler three times, CAST only counts on a full justified line, TRIM needs a cast slug, EJECT banks the line, two rounds bank 3 bonus points. Casting short resets the assembler, ejecting untrimmed jams and resets the stage.",
    "study": "New mechanic, no variant and no reskin, swarm batch 50 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Matrices assembled",
      "hint": "Matrices assembled - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Slug cast",
      "hint": "Slug cast - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Slug trimmed",
      "hint": "Slug trimmed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Line ejected",
      "hint": "Line ejected - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "linotype",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011426-snake-linotype-slug-casting",
    "✨ Snake Linotype Slug Casting",
    "Assemble matrices, cast the slug, trim the line, eject it true.",
    97,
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
