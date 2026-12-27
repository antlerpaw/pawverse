// New era handcrafted per-mode rules file, swarm 2026-12-27 21:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011257-snake-parchment-herse-tension",
  "label": "📜 Snake Parchment Herse Tension",
  "family": "parchmentherse",
  "desc": "Limed skin stretched on the herse, pegs pulled axis by axis.",
  "tempo": 1.0,
  "rules": {
    "objective": "Parchment is limed skin dried under tension, never tanned leather: the wet skin is laced to the herse frame with cords and pegs, scraped with a lunellum while it dries, and tightened a little at a time. Pull one side twice in a row and the sheet cockles; alternate the axes and it dries flat, thin and strong enough for a deed.",
    "win": "Reach 14 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D parchmentherse map geometry in the three.js scene, 5 obstacles, tick 112 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "Alternate axes, never repeat: pads are NORTH, SOUTH, EAST, WEST. A pull on the north-south axis must be followed by east-west and back again. Two pulls on the same axis cockle the sheet and the pegs slacken to the start.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 21:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Lime the skin clean",
      "hint": "Lime the skin clean - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Lace cords to the herse",
      "hint": "Lace cords to the herse - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Pull the first axis true",
      "hint": "Pull the first axis true - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Scrape with the lunellum",
      "hint": "Scrape with the lunellum - head on the pad, body clear of the tail."
    },
    {
      "step": 5,
      "name": "Dry flat under tension",
      "hint": "Dry flat under tension - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "parchmentherse",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011257-snake-parchment-herse-tension",
    "📜 Snake Parchment Herse Tension",
    "Limed skin stretched on the herse, pegs pulled axis by axis.",
    112,
    5,
    0,
    1,
    1,
    0,
    120,
    14,
    0
  ]
};
