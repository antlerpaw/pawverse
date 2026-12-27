// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011156-snake-orchard-graft-union",
  "label": "🌿 Snake Orchard Graft Union",
  "family": "graft",
  "desc": "Match scion to rootstock by cambium angle, then wrap the union.",
  "tempo": 1.0,
  "rules": {
    "objective": "The rootstock stump shows a cut angle. Pick the scion pad whose angle label matches it exactly, then slither to the wax wrap pad to seal the union before choosing the next graft. A mismatched scion is rejected and a wrap with no scion wastes the wax. Three sealed grafts and the orchard row blooms. Reach 12 points before the 105 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the graft layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D graft map geometry in the three.js scene, 4 obstacles, tick 100 ms, flags 17 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 105 s.",
    "special": "Two-phase grafting: angle match first, wrap second, order matters.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011156-snake-orchard-graft-union",
    "🌿 Snake Orchard Graft Union",
    "Match scion to rootstock by cambium angle, then wrap the union.",
    100,
    4,
    17,
    1,
    1,
    0,
    105,
    12,
    0
  ]
};
