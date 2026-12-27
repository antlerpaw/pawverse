// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011107-snake-ice-floe-drift",
  "label": "🧊 Snake Ice Floe Drift",
  "family": "floe",
  "desc": "Stand on a drifting floe and ride it to the far dock.",
  "tempo": 0.92,
  "rules": {
    "objective": "A cold lake fills the map and three ice floes drift in slow circles, each with a glowing standing ring. Park your head in a floe ring and ride: the floe carries your position around its circuit, and stepping off at the far dock ring while riding banks the crossing. Step off early and you are just a wet snake in the middle of a lake. Reach 10 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 10 points. The fastest line plays the floe layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D floe map geometry in the three.js scene, 3 obstacles, tick 98 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.92, clock 95 s.",
    "special": "The floes move whether you ride or not, so the skill is boarding the right floe at the right phase, like a bus that never stops and is made of ice. Your tail stays where you left it, a dotted line of bad decisions across the water.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011107-snake-ice-floe-drift",
    "🧊 Snake Ice Floe Drift",
    "Stand on a drifting floe and ride it to the far dock.",
    98,
    3,
    2,
    1,
    1,
    0,
    95,
    10,
    0
  ]
};
