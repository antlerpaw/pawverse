// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011112-snake-shadow-puppet-theatre",
  "label": "🎭 Snake Shadow Puppet Theatre",
  "family": "shadow",
  "desc": "Stand in the lamp light so your shadow fills the screen ring.",
  "tempo": 0.96,
  "rules": {
    "objective": "A theatre screen stands at the north edge, a lamp glows at the south, and a target ring is painted on the screen. Stand in the light cone at the right distance so your shadow fills the ring: too close and the shadow is a blob, too far and it vanishes. Hold the sweet spot while the lamp flickers and the audience applauds with points. Reach 10 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 10 points. The fastest line plays the shadow layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D shadow map geometry in the three.js scene, 4 obstacles, tick 95 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 90 s.",
    "special": "Distance is the dial: the sweet spot is a band between lamp and screen, and it drifts sideways as the lamp sways. You are aiming with your whole body, and the tail makes the shadow a snake, which is the entire show.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011112-snake-shadow-puppet-theatre",
    "🎭 Snake Shadow Puppet Theatre",
    "Stand in the lamp light so your shadow fills the screen ring.",
    95,
    4,
    8,
    1,
    1,
    0,
    90,
    10,
    0
  ]
};
