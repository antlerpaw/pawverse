// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011181-snake-clepsydra-drip-rate",
  "label": "💧 Snake Clepsydra Drip Rate",
  "family": "clepsydra",
  "desc": "Open or close the valve until the drip rate matches the hour mark, then hold it there.",
  "tempo": 0.98,
  "rules": {
    "objective": "A bronze water clock stands on the 3D plaza: an upper vessel drips through a valve into a lower vessel with hour marks. OPEN and CLOSE pads step the valve through five drip rates. Each hour demands one exact rate, announced above the vessel. While the rate matches, the lower vessel fills toward the mark; while it does not, the fill leaks back, so a lucky guess held for one second earns nothing. Match the rate, then defend it while the vessel fills, and be ready to re-trim when the next hour demands a different rate. Fill two hours. Reach 12 points before the 115 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the clepsydra layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D clepsydra map geometry in the three.js scene, 4 obstacles, tick 102 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 115 s.",
    "special": "Rate matching with leaky integration: progress is the time integral of an exact flow-rate match and decays off target, so the skill is holding a control setting steady, not reaching a place.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011181-snake-clepsydra-drip-rate",
    "💧 Snake Clepsydra Drip Rate",
    "Open or close the valve until the drip rate matches the hour mark, then hold it there.",
    102,
    4,
    32,
    1,
    1,
    0,
    115,
    12,
    0
  ]
};
