// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011161-snake-glassblower-breath-bubble",
  "label": "🫧 Snake Glassblower Breath Bubble",
  "family": "glassblow",
  "desc": "Hold your breath on the blow pad, release inside the bubble size band.",
  "tempo": 0.98,
  "rules": {
    "objective": "A molten gather glows on the blowpipe. Park your head on the BLOW pad to inflate the bubble, then leave the pad to release: the bubble only sets if its size lands inside the glowing band. Too small and it slumps back, too big and it pops. The band moves for the second vessel, so the same held breath never works twice. Set two vessels. Reach 12 points before the 100 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the glassblow layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D glassblow map geometry in the three.js scene, 3 obstacles, tick 101 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 100 s.",
    "special": "Hold and release pressure band: inflation is continuous while you stay, judgement happens on the release, and overshooting pops the bubble outright.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011161-snake-glassblower-breath-bubble",
    "🫧 Snake Glassblower Breath Bubble",
    "Hold your breath on the blow pad, release inside the bubble size band.",
    101,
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
