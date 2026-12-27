// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011190-snake-rope-bridge-tension",
  "label": "🌉 Snake Rope Bridge Tension",
  "family": "ropebridge",
  "desc": "Tension both anchor ropes to keep the sag in band while the deer crosses.",
  "tempo": 1.02,
  "rules": {
    "objective": "A rope bridge spans a 3D gorge and a deer walks it plank by plank. Two anchor pads, LEFT and RIGHT, wind tension into each end of the bridge. The deer's weight makes the middle sag, and the sag deepens as it reaches the centre; too little tension and the deck dips toward the river, too much and the ropes sing and the planks tilt the other way. Keep the sag readout inside the green band for the whole crossing by alternating pads as the load shifts from one end to the other. Two full crossings bank the layer, and the second deer is heavier. Reach 12 points before the 115 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D ropebridge map geometry in the three.js scene, 4 obstacles, tick 99 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 115 s.",
    "special": "Moving-load tension balancing: the disturbance travels across the structure, so the correct input changes sign mid-task.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011190-snake-rope-bridge-tension",
    "🌉 Snake Rope Bridge Tension",
    "Tension both anchor ropes to keep the sag in band while the deer crosses.",
    99,
    4,
    32,
    1,
    1,
    0,
    115,
    12,
    0
  ]
};
