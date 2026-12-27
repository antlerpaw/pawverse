// New era handcrafted per-mode rules file, swarm 2026-12-27 15:29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011217-snake-wind-turbine-yaw-pitch",
  "label": "🌬️ Snake Wind Turbine Yaw Pitch",
  "family": "turbineyaw",
  "desc": "Yaw into shifting wind, feather pitch before gusts overspeed.",
  "tempo": 1.0,
  "rules": {
    "objective": "A turbine only earns when its nacelle faces the wind, but yaw motors are slow and the wind veers in steps. Blade pitch is the second lever: fine pitch catches light air, feathered pitch spills a gust before rotor speed trips the overspeed brake and locks you out. Read the anemometer trend, yaw early, feather before the gust front arrives, then unfeather to harvest. Two weather fronts, the second veering the other way.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D turbineyaw map geometry in the three.js scene, 4 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 125 s.",
    "special": "Slow yaw tracking plus anticipatory pitch feathering against a gust front, overspeed lockout punishes greed.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "phases": [
    {
      "step": 1,
      "name": "Read wind direction trend",
      "hint": "Read wind direction trend - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Yaw the nacelle early",
      "hint": "Yaw the nacelle early - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Set fine pitch for light air",
      "hint": "Set fine pitch for light air - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Feather ahead of the gust",
      "hint": "Feather ahead of the gust - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Unfeather and harvest",
      "hint": "Unfeather and harvest - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "turbineyaw",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011217-snake-wind-turbine-yaw-pitch",
    "🌬️ Snake Wind Turbine Yaw Pitch",
    "Yaw into shifting wind, feather pitch before gusts overspeed.",
    102,
    4,
    0,
    1,
    1,
    0,
    125,
    14,
    0
  ]
};
