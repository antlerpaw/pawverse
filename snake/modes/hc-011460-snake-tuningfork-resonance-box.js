// New era handcrafted per-mode rules file, swarm batch 55 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011460-snake-tuningfork-resonance-box",
  "label": "✨ Snake Tuning Fork Resonance Box",
  "family": "tuningfork",
  "desc": "Strike the fork, seat it on the box, match the string, hear it ring.",
  "tempo": 1.06,
  "rules": {
    "objective": "A tuning fork rings at one fixed pitch because its two tines flex against each other and cancel at the stem; pressing the stem to a hollow resonance box couples that quiet vibration into the air. Touch a tine and the ring dies, strike it on steel and it clangs with overtones.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tuningfork map geometry in the three.js scene, 5 obstacles, tick 95 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 120 s.",
    "special": "TUNINGFORK: STRIKE rings the fork on the knee pad, BOX only couples a ringing fork, STRING tunes up to the fork twice, RING banks the matched pitch set true, two rounds bank 3 bonus points. Seating a silent fork amplifies nothing, matching before coupling tunes to a guess.",
    "study": "New mechanic, no variant and no reskin, swarm batch 55 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Fork struck",
      "hint": "Fork struck - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Box coupled",
      "hint": "Box coupled - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "String matched",
      "hint": "String matched - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Pitch rung",
      "hint": "Pitch rung - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "tuningfork",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011460-snake-tuningfork-resonance-box",
    "✨ Snake Tuning Fork Resonance Box",
    "Strike the fork, seat it on the box, match the string, hear it ring.",
    95,
    5,
    32,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
