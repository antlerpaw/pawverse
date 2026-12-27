// New era handcrafted per-mode rules file, swarm 2026-12-27 18:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011233-snake-compost-thermophilic-turn",
  "label": "🌡️ Snake Compost Thermophilic Turn",
  "family": "compostheat",
  "desc": "Greens, browns, moisture and oxygen make the heat.",
  "tempo": 0.98,
  "rules": {
    "objective": "A compost pile heats itself when carbon-rich browns, nitrogen-rich greens, water and oxygen stay in balance: too many greens turn slimy and sour, too dry and microbes stall, too wet and air is squeezed out into anaerobic stink. Turning dumps heat but restores oxygen, so the art is riding the thermophilic peak without cooking it dry. The second pile starts wetter and needs browns before turning.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D compostheat map geometry in the three.js scene, 4 obstacles, tick 108 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "Microbial heat budget: ratio, moisture and oxygen trade peak temperature against sour anaerobic collapse.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 18:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Layer greens and browns",
      "hint": "Layer greens and browns - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Wet to wrung sponge",
      "hint": "Wet to wrung sponge - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Watch the core heat",
      "hint": "Watch the core heat - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Turn for oxygen",
      "hint": "Turn for oxygen - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Cure the finished pile",
      "hint": "Cure the finished pile - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "compostheat",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011233-snake-compost-thermophilic-turn",
    "🌡️ Snake Compost Thermophilic Turn",
    "Greens, browns, moisture and oxygen make the heat.",
    108,
    4,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
