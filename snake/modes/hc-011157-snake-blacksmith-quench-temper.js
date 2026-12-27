// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011157-snake-blacksmith-quench-temper",
  "label": "🔨 Snake Blacksmith Quench Temper",
  "family": "quench",
  "desc": "Quench the blade only inside the straw temper colour window.",
  "tempo": 1.06,
  "rules": {
    "objective": "The blade in the forge heats through colour stages: dull, cherry, straw, blue, white. Carry your head to the quench tank only while it glows straw, the temper window. Quench too cold and nothing sets, too hot and the edge cracks, either way the heat cycle restarts. Two clean quenches and the paw blade is finished. Reach 12 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the quench layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D quench map geometry in the three.js scene, 3 obstacles, tick 98 ms, flags 33 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 95 s.",
    "special": "Timing window on a heating cycle: act inside one colour stage, not on a sequence.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011157-snake-blacksmith-quench-temper",
    "🔨 Snake Blacksmith Quench Temper",
    "Quench the blade only inside the straw temper colour window.",
    98,
    3,
    33,
    1,
    1,
    0,
    95,
    12,
    0
  ]
};
