// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011153-snake-archaeology-brush-grid",
  "label": "🏺 Snake Archaeology Brush Grid",
  "family": "digbrush",
  "desc": "Brush the dig grid gently: reveal the buried pattern without cracking it.",
  "tempo": 0.94,
  "rules": {
    "objective": "A buried paw pattern sleeps under a three by three dig grid. Crossing a cell brushes it once: plain soil clears in one stroke, artifact cells glow after the first stroke and need exactly one more. Brush an artifact cell a third time and it cracks, burying the whole pattern again. Reveal every artifact cell with exactly two strokes and none cracked to lift the find. Reach 12 points before the 110 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the digbrush layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D digbrush map geometry in the three.js scene, 3 obstacles, tick 103 ms, flags 17 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 110 s.",
    "special": "Exact stroke budget mechanic: every cell has a correct number of touches and one touch too many destroys the set.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011153-snake-archaeology-brush-grid",
    "🏺 Snake Archaeology Brush Grid",
    "Brush the dig grid gently: reveal the buried pattern without cracking it.",
    103,
    3,
    17,
    1,
    1,
    0,
    110,
    12,
    0
  ]
};
