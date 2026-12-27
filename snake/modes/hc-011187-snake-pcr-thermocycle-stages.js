// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011187-snake-pcr-thermocycle-stages",
  "label": "🌡️ Snake PCR Thermocycle Stages",
  "family": "pcrcycle",
  "desc": "Cycle 95 denature, 55 anneal, 72 extend in order, holding each stage to amplify.",
  "tempo": 1.04,
  "rules": {
    "objective": "A thermocycler block glows in the 3D lab with three temperature pads: 95 DENATURE, 55 ANNEAL and 72 EXTEND. PCR only works in that exact order, and each stage must be held: stand on the pad until its hold bar fills before moving on. Jumping to the wrong temperature denatures your primers and resets the cycle, and leaving a stage early wastes the hold. Each full 95-55-72 cycle doubles the copy count shown on the block, and the glow brightens with every doubling. Complete three full cycles to amplify enough copies and bank the layer, then the block resets for the next sample. Reach 12 points before the 115 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pcrcycle map geometry in the three.js scene, 4 obstacles, tick 96 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 115 s.",
    "special": "Ordered thermal stage machine with hold times and exponential payoff: sequence, dwell and cycle count all matter, a wrong step resets the cycle.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011187-snake-pcr-thermocycle-stages",
    "🌡️ Snake PCR Thermocycle Stages",
    "Cycle 95 denature, 55 anneal, 72 extend in order, holding each stage to amplify.",
    96,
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
