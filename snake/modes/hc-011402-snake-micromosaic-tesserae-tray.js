// New era handcrafted per-mode rules file, swarm batch 46 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011402-snake-micromosaic-tesserae-tray",
  "label": "✨ Snake Micromosaic Tesserae Tray",
  "family": "micromosaic",
  "desc": "Pull the enamel cane, nip the tesserae, set the picture, polish the tray.",
  "tempo": 1.04,
  "rules": {
    "objective": "Micromosaic pulls thin enamel canes, nips them into tiny tesserae and sets thousands upright in mastic to paint a picture smaller than a postage stamp, and the snake head is the tweezers. Pull three canes, nip tesserae to size, set the picture row by row, then polish the tray. Setting un-nipped cane leaves a ridge, and polishing loose tesserae scatters the picture.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D micromosaic map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 120 s.",
    "special": "MICROMOSAIC: PULL draws one enamel cane. NIP cuts one tessera to size. SET needs three nipped tesserae or a ridge stands. POLISH banks a tiny picture and scatters loose tesserae.",
    "study": "New mechanic, no variant and no reskin, swarm batch 46 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cane pulled",
      "hint": "Cane pulled - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Tesserae nipped",
      "hint": "Tesserae nipped - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Picture set",
      "hint": "Picture set - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Tray polished",
      "hint": "Tray polished - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "micromosaic",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011402-snake-micromosaic-tesserae-tray",
    "✨ Snake Micromosaic Tesserae Tray",
    "Pull the enamel cane, nip the tesserae, set the picture, polish the tray.",
    98,
    5,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
