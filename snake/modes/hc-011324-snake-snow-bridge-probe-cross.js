// New era handcrafted per-mode rules file, swarm batch 33 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011324-snake-snow-bridge-probe-cross",
  "label": "🏔️ Snake Snow Bridge Probe Cross",
  "family": "snowbridge",
  "desc": "Anchor the rope, probe the bridge thrice, mark the line, cross it once.",
  "tempo": 1.02,
  "rules": {
    "objective": "A snow bridge spans the crevasse and the snake head leads the rope team. Anchor the rope first, probe the bridge three times to sound the hollow, mark the safe line, then cross once. A fourth probe punches through and the sounding starts over.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D snowbridge map geometry in the three.js scene, 7 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "SNOWBRIDGE: ANCHOR fixes the rope. PROBE sounds the bridge, exactly three soundings and a fourth punches through. MARK needs two soundings. CROSS banks only anchored, thrice probed and marked.",
    "study": "New mechanic, no variant and no reskin, swarm batch 33 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Rope anchored",
      "hint": "Rope anchored - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Bridge probed",
      "hint": "Bridge probed - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Line marked",
      "hint": "Line marked - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Bridge crossed",
      "hint": "Bridge crossed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "snowbridge",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011324-snake-snow-bridge-probe-cross",
    "🏔️ Snake Snow Bridge Probe Cross",
    "Anchor the rope, probe the bridge thrice, mark the line, cross it once.",
    102,
    7,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
