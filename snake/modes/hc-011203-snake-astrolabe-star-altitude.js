// New era handcrafted per-mode rules file, night swarm 2026-12-27 14:55.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011203-snake-astrolabe-star-altitude",
  "label": "✨ Snake Astrolabe Star Altitude",
  "family": "astrolabe",
  "desc": "Sight the star, read its altitude on the ring, then set the rete to the matching hour line.",
  "tempo": 0.98,
  "rules": {
    "objective": "A brass astrolabe hangs over the arena and a star climbs, peaks and sinks. Stand on SIGHT when the star crosses the glowing altitude ring, neither early nor late, then rotate the rete by standing on TURN until the star pointer meets the hour line the sky asks for. Sight too early and the altitude reading is low, sight late and it is already falling: both readings are judged. Two true sightings at two different stars bank the layer. Reach 12 points before the 120 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D astrolabe map geometry in the three.js scene, 3 obstacles, tick 102 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "Altitude timing plus dial rotation: one judged instant, then one judged angle, in that order.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27 14:55. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011203-snake-astrolabe-star-altitude",
    "✨ Snake Astrolabe Star Altitude",
    "Sight the star, read its altitude on the ring, then set the rete to the matching hour line.",
    102,
    3,
    2,
    1,
    1,
    0,
    120,
    12,
    0
  ]
};
