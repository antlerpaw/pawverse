// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011188-snake-packet-routing-ttl",
  "label": "📦 Snake Packet Routing TTL",
  "family": "packetttl",
  "desc": "Route packets node to node before their TTL expires, short paths cost fewer hops.",
  "tempo": 1.08,
  "rules": {
    "objective": "A mesh of router nodes floats over the 3D floor, each node a glowing pad. A packet spawns at the source with a TTL counter: every hop to a neighbouring node decrements it, and at zero the packet is dropped and must be retransmitted from the source. Visit nodes in a connected path to the destination before the TTL runs out; the long scenic route through every node looks safe but burns hops, while the short path needs you to read which nodes actually link. Deliver two packets to bank the layer, and each new packet spawns with a tighter TTL, so the route you learned must get shorter, not just faster. Reach 12 points before the 110 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D packetttl map geometry in the three.js scene, 5 obstacles, tick 94 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 110 s.",
    "special": "Graph pathfinding under a hop budget: TTL makes path length, not travel speed, the scarce resource, and dropped packets restart the route.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011188-snake-packet-routing-ttl",
    "📦 Snake Packet Routing TTL",
    "Route packets node to node before their TTL expires, short paths cost fewer hops.",
    94,
    5,
    1,
    1,
    1,
    0,
    110,
    12,
    0
  ]
};
