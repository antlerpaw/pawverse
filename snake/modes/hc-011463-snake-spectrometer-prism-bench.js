// New era handcrafted per-mode rules file, swarm batch 56 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011463-snake-spectrometer-prism-bench",
  "label": "✨ Snake Spectrometer Prism Bench",
  "family": "spectrometer",
  "desc": "Light the slit, collimate the beam, turn the prism, name the lines.",
  "tempo": 0.98,
  "rules": {
    "objective": "A spectrometer passes light through a narrow slit and collimator onto a prism, which bends each wavelength by a different angle; rotating the prism to minimum deviation makes the measured angles honest, and the bright lines name the element.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D spectrometer map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "SPECTROMETER: SLIT x1 COLLIM x2 PRISM x1 LINES x1. SLIT REFUSED - LAMP COLD. PRISM TURNED ON A FAN OF LIGHT. NAMED LINES THAT WERE NOT THERE. Two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 56 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Slit Lit Even",
      "hint": "Slit Lit Even - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Beam Parallel And True",
      "hint": "Beam Parallel And True - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Minimum Deviation Found",
      "hint": "Minimum Deviation Found - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Element Named By Its Lines",
      "hint": "Element Named By Its Lines - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "spectrometer",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011463-snake-spectrometer-prism-bench",
    "✨ Snake Spectrometer Prism Bench",
    "Light the slit, collimate the beam, turn the prism, name the lines.",
    98,
    5,
    2,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
