// New era handcrafted per-mode rules file, swarm batch 54 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011453-snake-winnowing-fan-chaff-toss",
  "label": "✨ Snake Winnowing Fan Chaff Toss",
  "family": "winnowing",
  "desc": "Thresh the sheaves, toss the grain, fan the chaff, sack the clean seed.",
  "tempo": 1.04,
  "rules": {
    "objective": "Winnowing cleans threshed grain with moving air: tossed into a breeze, the heavy kernels fall straight back to the sheet while light chaff and straw blow away downwind. Tossing before threshing throws whole ears, and fanning too hard carries good grain off with the chaff, so the toss height and the wind must match.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D winnowing map geometry in the three.js scene, 5 obstacles, tick 97 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "WINNOWING: THRESH beats the sheaves twice, TOSS lifts the grain into the air, FAN only blows chaff off tossed grain, SACK banks the clean seed, two rounds bank 3 bonus points. Tossing unthreshed ears scatters the harvest, sacking before the fan bags the chaff with the grain.",
    "study": "New mechanic, no variant and no reskin, swarm batch 54 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Sheaves threshed",
      "hint": "Sheaves threshed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Grain tossed",
      "hint": "Grain tossed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Chaff fanned",
      "hint": "Chaff fanned - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Seed sacked",
      "hint": "Seed sacked - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "winnowing",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011453-snake-winnowing-fan-chaff-toss",
    "✨ Snake Winnowing Fan Chaff Toss",
    "Thresh the sheaves, toss the grain, fan the chaff, sack the clean seed.",
    97,
    5,
    1,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
