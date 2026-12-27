// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011167-snake-sheepdog-pen-herd",
  "label": "🐑 Snake Sheepdog Pen Herd",
  "family": "sheepdog",
  "desc": "Approach sheep from behind so they flee into the pen, never head-on.",
  "tempo": 1.0,
  "rules": {
    "objective": "Three sheep graze the 3D pasture and a pen waits at the north fence. Sheep flee directly away from your head, so your approach angle is the steering: come in from the south and a sheep bolts north into the pen, come in head-on and it scatters sideways across the field. A penned sheep stays penned only while you keep clear of the gate. Pen all three, then the flock is let out at fresh spots and you herd again. Reach 12 points before the 105 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the sheepdog layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D sheepdog map geometry in the three.js scene, 3 obstacles, tick 103 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 105 s.",
    "special": "Indirect herding by repulsion vector: you never touch the cargo, your position relative to each sheep decides its flight direction, so positioning behind the flock is the whole skill.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011167-snake-sheepdog-pen-herd",
    "🐑 Snake Sheepdog Pen Herd",
    "Approach sheep from behind so they flee into the pen, never head-on.",
    103,
    3,
    1,
    1,
    1,
    0,
    105,
    12,
    0
  ]
};
