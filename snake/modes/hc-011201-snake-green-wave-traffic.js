// New era handcrafted per-mode rules file, hourly swarm 2026-12-27 14:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011201-snake-green-wave-traffic",
  "label": "🚦 Snake Green Wave Traffic",
  "family": "greenwave",
  "desc": "Offset the avenue signals so the car catches every green without stopping.",
  "tempo": 1.06,
  "rules": {
    "objective": "A car drives itself down an avenue of three traffic lights, each cycling green, amber, red on the same period but with its own offset. Stand on SHIFT 2 or SHIFT 3 to advance that light offset by one step, and tune both so the car, arriving later at each light, always meets green: a green wave. If the car meets red it stops, the wave is broken, and it starts the avenue again. Two full no-stop runs at two different car speeds bank the layer. Reach 12 points before the 115 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D greenwave map geometry in the three.js scene, 3 obstacles, tick 96 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 115 s.",
    "special": "Phase offset tuning: two signal offsets must be set against travel time so a moving car phase-locks to green.",
    "study": "New mechanic, no variant and no reskin, hourly swarm batch 2026-12-27 14:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011201-snake-green-wave-traffic",
    "🚦 Snake Green Wave Traffic",
    "Offset the avenue signals so the car catches every green without stopping.",
    96,
    3,
    0,
    1,
    1,
    0,
    115,
    12,
    0
  ]
};
