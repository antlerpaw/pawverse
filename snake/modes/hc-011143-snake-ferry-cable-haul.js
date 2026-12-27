// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011143-snake-ferry-cable-haul",
  "label": "⛴️ Snake Ferry Cable Haul",
  "family": "ferryhaul",
  "desc": "Haul the cable ferry across the river and dock it gently.",
  "tempo": 1.0,
  "rules": {
    "objective": "A cable ferry floats between two banks and the river current keeps pushing it sideways. Haul pads on the left and right banks give the ferry momentum toward that bank, but momentum carries: slam into a bank too fast and the ferry bounces back into the current. Feather the hauls so the ferry arrives slow, dock it, then haul it back the other way. Reach 12 points before the 100 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the ferryhaul layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D ferryhaul map geometry in the three.js scene, 3 obstacles, tick 99 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 100 s.",
    "special": "Momentum docking: impulse hauls plus friction and current drift, arrival speed decides dock or bounce, not arrival alone.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011143-snake-ferry-cable-haul",
    "⛴️ Snake Ferry Cable Haul",
    "Haul the cable ferry across the river and dock it gently.",
    99,
    3,
    1,
    1,
    1,
    0,
    100,
    12,
    0
  ]
};
