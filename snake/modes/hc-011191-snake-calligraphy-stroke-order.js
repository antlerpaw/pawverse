// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011191-snake-calligraphy-stroke-order",
  "label": "🖌️ Snake Calligraphy Stroke Order",
  "family": "calligraphy",
  "desc": "Paint each stroke start to end in the fixed stroke order, wrong order smears the character.",
  "tempo": 0.96,
  "rules": {
    "objective": "A giant character is ruled on the 3D paper as four strokes, each with a numbered start pad and end pad. Paint stroke 1 from its start to its end, then stroke 2, and so on: direction matters as much as order, because a stroke entered end-first is a smear, and touching any later stroke early resets the character to blank paper. The lit stroke bar shows what is already inked and the readout names the next pad, so the skill is route planning across the paper without clipping a future stroke pad on the way. Two clean characters bank the layer, and the second character is painted in reverse stroke order. Reach 12 points before the 110 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D calligraphy map geometry in the three.js scene, 3 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 110 s.",
    "special": "Ordered directed stroke sequence: both the permutation of strokes and the direction inside each stroke are fixed, and one out-of-order touch voids the whole character.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011191-snake-calligraphy-stroke-order",
    "🖌️ Snake Calligraphy Stroke Order",
    "Paint each stroke start to end in the fixed stroke order, wrong order smears the character.",
    100,
    3,
    0,
    1,
    1,
    0,
    110,
    12,
    0
  ]
};
