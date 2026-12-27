// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011172-snake-bonsai-prune-window",
  "label": "🌳 Snake Bonsai Prune Window",
  "family": "bonsai",
  "desc": "Prune each branch only while its tip sits inside the green window.",
  "tempo": 0.98,
  "rules": {
    "objective": "Four bonsai branches grow at different rates and each tip pad glows as it passes through its pruning window. Snip a branch by touching its pad while the tip is inside the green window and it sets in shape. Snip too early and you cut a bud, the branch sulks and regrows from zero. Let a tip grow past the window and it lignifies, too woody to shape, and must be cut back hard. Shape all four branches. Reach 12 points before the 105 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the bonsai layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D bonsai map geometry in the three.js scene, 4 obstacles, tick 101 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 105 s.",
    "special": "Per-branch growth windows at different rates: four independent timers each with an early, ripe and too-late state, and the order you service them is a scheduling problem.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011172-snake-bonsai-prune-window",
    "🌳 Snake Bonsai Prune Window",
    "Prune each branch only while its tip sits inside the green window.",
    101,
    4,
    32,
    1,
    1,
    0,
    105,
    12,
    0
  ]
};
