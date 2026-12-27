// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011182-snake-pressed-flower-press",
  "label": "🌼 Snake Pressed Flower Press",
  "family": "pressedflower",
  "desc": "Stack flower, paper and weight in order, then keep the press pressure in the band.",
  "tempo": 0.94,
  "rules": {
    "objective": "A wooden flower press waits on the 3D herbarium table. First build the sandwich in order: visit FLOWER, then PAPER, then WEIGHT, because paper under the flower or weight before paper ruins the specimen and resets the stack. Then work the press ring: standing in the ring squeezes pressure up, leaving lets it bleed off. The specimen only dries while pressure sits inside the green band. Too little and nothing dries, too much and the petals crush and the stack is lost. Pulse in and out of the ring to hold the band until the flower is dry. Press two specimens. Reach 12 points before the 115 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the pressedflower layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pressedflower map geometry in the three.js scene, 5 obstacles, tick 106 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 115 s.",
    "special": "Ordered assembly followed by band-holding pressure control: a sequencing phase gates a continuous regulation phase where both under and over pressure fail, unlike a simple hold-to-charge.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011182-snake-pressed-flower-press",
    "🌼 Snake Pressed Flower Press",
    "Stack flower, paper and weight in order, then keep the press pressure in the band.",
    106,
    5,
    16,
    1,
    1,
    0,
    115,
    12,
    0
  ]
};
