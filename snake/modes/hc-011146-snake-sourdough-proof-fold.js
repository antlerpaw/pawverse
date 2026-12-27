// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011146-snake-sourdough-proof-fold",
  "label": "🍞 Snake Sourdough Proof Fold",
  "family": "sourdoughfold",
  "desc": "Fold the dough only when the proof is ripe, never early or late.",
  "tempo": 0.98,
  "rules": {
    "objective": "The dough proofs on its own clock and swells as the proof rises. Fold it inside the ripe window and it gains strength, fold too early and you knock the air out and restart the proof, and leave it too long and it overproofs and collapses by itself. Three ripe folds in a row bake the loaf, and each fold proofs faster than the last. Reach 12 points before the 110 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the sourdoughfold layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D sourdoughfold map geometry in the three.js scene, 3 obstacles, tick 101 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 110 s.",
    "special": "Ripe-window timing with two failure sides: early folds reset the proof, late folds collapse it, only the middle counts.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011146-snake-sourdough-proof-fold",
    "🍞 Snake Sourdough Proof Fold",
    "Fold the dough only when the proof is ripe, never early or late.",
    101,
    3,
    1,
    1,
    1,
    0,
    110,
    12,
    0
  ]
};
