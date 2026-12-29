// New era handcrafted per-mode rules file, swarm batch 50 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011427-snake-dryplate-emulsion-coating",
  "label": "✨ Snake Dry Plate Emulsion Coating",
  "family": "dryplate",
  "desc": "Coat the glass, sensitise in silver, expose, develop the latent image.",
  "tempo": 0.98,
  "rules": {
    "objective": "A gelatin dry plate is coated with warm emulsion on clean glass, sensitised with silver bromide, dried in the dark, exposed in the camera and developed so the latent image rises in the tray. Exposing an unsensitised plate records nothing at all, and developing before exposure just washes good silver down the sink.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D dryplate map geometry in the three.js scene, 4 obstacles, tick 102 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "DRYPLATE: COAT lays emulsion three times, SENSITISE needs a full coat, EXPOSE only counts on a sensitised plate, DEVELOP banks the negative, two rounds bank 3 bonus points. Exposing bare glass fogs the batch and resets the stage.",
    "study": "New mechanic, no variant and no reskin, swarm batch 50 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Glass coated",
      "hint": "Glass coated - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Plate sensitised",
      "hint": "Plate sensitised - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Plate exposed",
      "hint": "Plate exposed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Negative developed",
      "hint": "Negative developed - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "dryplate",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011427-snake-dryplate-emulsion-coating",
    "✨ Snake Dry Plate Emulsion Coating",
    "Coat the glass, sensitise in silver, expose, develop the latent image.",
    102,
    4,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
