// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011102-snake-echo-sonar-cavern",
  "label": "🦇 Snake Echo Sonar Cavern",
  "family": "sonar",
  "desc": "Ping the cavern, then visit the echoes in the order they answered.",
  "tempo": 0.94,
  "rules": {
    "objective": "The cavern is fogged and three crystal pads hide in the dark. Crossing the sonar dish ring fires a ping: the pads answer one after another with a glow, in an order that changes every ping. Visit the pads in the order they answered before the echo fades. A wrong pad scrambles the sequence and you must ping again. Reach 10 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 10 points. The fastest line plays the sonar layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D sonar map geometry in the three.js scene, 7 obstacles, tick 96 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 90 s.",
    "special": "Memory under fog: the sequence is shown once per ping, never written down, and the pads go dark while you travel. The dish ring is the only safe place to re-ping, so routes are planned dish, pad, pad, pad, dish. Apples still spawn in the dark and the tail still kills, echolocation or not.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011102-snake-echo-sonar-cavern",
    "🦇 Snake Echo Sonar Cavern",
    "Ping the cavern, then visit the echoes in the order they answered.",
    96,
    7,
    2,
    1,
    1,
    0,
    90,
    10,
    0
  ]
};
