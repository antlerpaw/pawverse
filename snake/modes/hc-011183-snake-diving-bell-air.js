// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011183-snake-diving-bell-air",
  "label": "🔔 Snake Diving Bell Air",
  "family": "divingbell",
  "desc": "Ride the bell down for pearls, but surface to refill air before it runs out.",
  "tempo": 1.06,
  "rules": {
    "objective": "A bronze diving bell hangs from a crane over the 3D harbour, with DOWN and UP pads working the winch and a pearl bed at three depths. Hold DOWN to sink, hold UP to rise, and stand in the bell ring at a pearl depth to gather that pearl. The deeper the bell, the faster its trapped air is spent, and the air gauge never refills underwater: only breaking the surface tops it up. Greedy trips that chain two deep pearls on one breath end in an emergency haul to the surface. Gather pearls across as many dives as your air discipline needs. Reach 12 points before the 110 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the divingbell layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D divingbell map geometry in the three.js scene, 6 obstacles, tick 98 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.06, clock 110 s.",
    "special": "Depth-priced resource budgeting: air consumption scales with depth, so every dive is a route-planning tradeoff between pearl depth and the surface refill trip, not a simple collect run.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011183-snake-diving-bell-air",
    "🔔 Snake Diving Bell Air",
    "Ride the bell down for pearls, but surface to refill air before it runs out.",
    98,
    6,
    2,
    1,
    1,
    0,
    110,
    12,
    0
  ]
};
