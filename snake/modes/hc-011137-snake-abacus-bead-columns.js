// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011137-snake-abacus-bead-columns",
  "label": "🧮 Snake Abacus Bead Columns",
  "family": "abacus",
  "desc": "Set three bead columns to the target number, then confirm.",
  "tempo": 0.98,
  "rules": {
    "objective": "Three abacus columns stand in the yard and a target number glows above the frame. Each column pad slides one bead up and wraps past nine, so hundreds, tens and ones are set independently. Reach the exact number and cross the confirm ring, then a new target is dealt. Reach 12 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the abacus layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D abacus map geometry in the three.js scene, 3 obstacles, tick 100 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 95 s.",
    "special": "Place-value composition: three independent wrapping digits, overshooting a column means looping it all the way round while your tail grows.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011137-snake-abacus-bead-columns",
    "🧮 Snake Abacus Bead Columns",
    "Set three bead columns to the target number, then confirm.",
    100,
    3,
    1,
    1,
    1,
    0,
    95,
    12,
    0
  ]
};
