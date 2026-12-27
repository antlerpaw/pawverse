// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011154-snake-origami-fold-sequence",
  "label": "🦢 Snake Origami Fold Sequence",
  "family": "origami",
  "desc": "Fold the paper corners in sequence, remembering each fold mirrors the sheet.",
  "tempo": 1.0,
  "rules": {
    "objective": "A giant sheet of paper floats over the arena with four corner pads. Fold the corners in the glowing sequence, but every fold flips the sheet over, so left and right mirror after each crease: the next corner in paper coordinates is the opposite pad on the ground. A wrong corner crumples the sheet flat and the sequence restarts. Four true folds and the paper crane stands up. Reach 12 points before the 100 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the origami layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D origami map geometry in the three.js scene, 3 obstacles, tick 99 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 100 s.",
    "special": "Mirroring coordinate mechanic: each successful fold flips the mapping between the shown sequence and the ground pads.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011154-snake-origami-fold-sequence",
    "🦢 Snake Origami Fold Sequence",
    "Fold the paper corners in sequence, remembering each fold mirrors the sheet.",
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
