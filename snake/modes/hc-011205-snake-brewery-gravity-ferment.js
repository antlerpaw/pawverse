// New era handcrafted per-mode rules file, night swarm 2026-12-27 14:55.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011205-snake-brewery-gravity-ferment",
  "label": "🍺 Snake Brewery Gravity Ferment",
  "family": "brewery",
  "desc": "Drop the hydrometer, watch gravity fall as yeast eats sugar, and rack at the target reading.",
  "tempo": 0.96,
  "rules": {
    "objective": "A fermenter bubbles and its specific gravity falls from 1.060 toward 1.010 as yeast converts sugar to alcohol. Stand on SAMPLE to drop the hydrometer and read the gravity, but every sample costs wort and cools the tank, slowing the yeast. Rack to the keg when the reading first reaches the target band: rack early and the beer is sweet and unfinished, rack late and it is dry and thin. Two batches, the second with a faster yeast, bank the layer. Reach 12 points before the 125 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D brewery map geometry in the three.js scene, 3 obstacles, tick 104 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 125 s.",
    "special": "Decaying quantity with costly measurement: sampling itself perturbs the process you measure.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27 14:55. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011205-snake-brewery-gravity-ferment",
    "🍺 Snake Brewery Gravity Ferment",
    "Drop the hydrometer, watch gravity fall as yeast eats sugar, and rack at the target reading.",
    104,
    3,
    16,
    1,
    1,
    0,
    125,
    12,
    0
  ]
};
