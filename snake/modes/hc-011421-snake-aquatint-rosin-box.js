// New era handcrafted per-mode rules file, swarm batch 49 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011421-snake-aquatint-rosin-box",
  "label": "✨ Snake Aquatint Rosin Box",
  "family": "aquatint",
  "desc": "Dust the rosin, melt the grain, stop out the whites, bite the tone in stages.",
  "tempo": 1.01,
  "rules": {
    "objective": "Aquatint makes tone, not line: rosin dust settles on the plate, heat melts each grain into an acid resist island, stop-out varnish protects the whites, and staged acid bites deepen the greys. Dust three rosin clouds, melt the grain, stop out before biting, then bite in stages. Biting unmelted dust lifts it clean off.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D aquatint map geometry in the three.js scene, 6 obstacles, tick 99 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.01, clock 120 s.",
    "special": "AQUATINT: DUST starts the work. MELT needs three dust plays first. STOPOUT only counts after three melt plays, wrong order resets the stage. BITE banks the round, two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 49 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Rosin dusted",
      "hint": "Rosin dusted - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Grain melted",
      "hint": "Grain melted - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Whites stopped out",
      "hint": "Whites stopped out - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Tone bitten",
      "hint": "Tone bitten - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "aquatint",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011421-snake-aquatint-rosin-box",
    "✨ Snake Aquatint Rosin Box",
    "Dust the rosin, melt the grain, stop out the whites, bite the tone in stages.",
    99,
    6,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
