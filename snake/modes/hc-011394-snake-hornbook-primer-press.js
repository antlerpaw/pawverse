// New era handcrafted per-mode rules file, swarm batch 44 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011394-snake-hornbook-primer-press",
  "label": "✨ Snake Hornbook Primer Press",
  "family": "hornbook",
  "desc": "Print the alphabet, paste it on oak, cover it with horn, tack it fast.",
  "tempo": 1.06,
  "rules": {
    "objective": "A hornbook is a printed alphabet sheet pasted on oak and covered with a translucent sheet of horn so small hands cannot wear it out, and the snake head is the primer maker. Print three alphabet sheets, paste each flat on its board, lay the horn cover over it, then tack the brass edge fast. Covering an unpasted sheet wrinkles the letters, and tacking before the horn is laid splits the bare paper.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D hornbook map geometry in the three.js scene, 5 obstacles, tick 97 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "HORNBOOK: PRINT pulls one alphabet sheet. PASTE mounts one sheet on oak. HORN needs three pasted boards or letters wrinkle. TACK banks a primer and splits bare paper.",
    "study": "New mechanic, no variant and no reskin, swarm batch 44 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Alphabet printed",
      "hint": "Alphabet printed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Sheet pasted",
      "hint": "Sheet pasted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Horn laid over",
      "hint": "Horn laid over - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Edge tacked fast",
      "hint": "Edge tacked fast - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "hornbook",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011394-snake-hornbook-primer-press",
    "✨ Snake Hornbook Primer Press",
    "Print the alphabet, paste it on oak, cover it with horn, tack it fast.",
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
