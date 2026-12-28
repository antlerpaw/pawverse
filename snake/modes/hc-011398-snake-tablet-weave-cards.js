// New era handcrafted per-mode rules file, swarm batch 45 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011398-snake-tablet-weave-cards",
  "label": "✨ Snake Tablet Weave Cards",
  "family": "tabletweave",
  "desc": "Thread the cards, turn them forward, beat the weft, reverse the twist.",
  "tempo": 1.02,
  "rules": {
    "objective": "Tablet weaving threads warp through holes in square cards; turning the pack twists the threads into a shed and builds the pattern, and the snake head is the weaver. Thread three card packs, turn them forward to open sheds, beat each weft home, then reverse the turn before the twist locks solid. Beating with no shed open packs the band crooked, and turning forever one way twists the warp into rope.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tabletweave map geometry in the three.js scene, 5 obstacles, tick 99 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "TABLETWEAVE: THREAD loads one card pack. TURN opens one shed. BEAT needs three open sheds or the band packs crooked. REVERSE banks a patterned band and ropes a one-way twist.",
    "study": "New mechanic, no variant and no reskin, swarm batch 45 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cards threaded",
      "hint": "Cards threaded - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Pack turned",
      "hint": "Pack turned - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Weft beaten",
      "hint": "Weft beaten - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Twist reversed",
      "hint": "Twist reversed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "tabletweave",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011398-snake-tablet-weave-cards",
    "✨ Snake Tablet Weave Cards",
    "Thread the cards, turn them forward, beat the weft, reverse the twist.",
    99,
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
