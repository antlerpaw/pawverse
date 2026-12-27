// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011162-snake-honey-centrifuge-spin",
  "label": "🍯 Snake Honey Centrifuge Spin",
  "family": "centrifuge",
  "desc": "Alternate left and right pads to spin the extractor, brake in the band.",
  "tempo": 1.1,
  "rules": {
    "objective": "The honey extractor only spins up when you stomp LEFT and RIGHT pads in strict alternation. Hitting the same side twice brakes the drum, and speed bleeds away on its own. Once the needle is inside the green band, stomp BRAKE to stop and drain the frames. Braking slow leaves honey in the comb, spinning past the red line shakes the frames loose. Drain two loads. Reach 12 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the centrifuge layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D centrifuge map geometry in the three.js scene, 4 obstacles, tick 96 ms, flags 17 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.1, clock 95 s.",
    "special": "Alternation acceleration: rhythm, not repetition, builds speed, and a separate brake judgement ends the spin inside a band.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011162-snake-honey-centrifuge-spin",
    "🍯 Snake Honey Centrifuge Spin",
    "Alternate left and right pads to spin the extractor, brake in the band.",
    96,
    4,
    17,
    1,
    1,
    0,
    95,
    12,
    0
  ]
};
