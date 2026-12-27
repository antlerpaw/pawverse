// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011195-snake-morse-telegraph-key",
  "label": "📡 Snake Morse Telegraph Key",
  "family": "morsekey",
  "desc": "Key dots and dashes by dwell time on the pad to send the target letter.",
  "tempo": 1.08,
  "rules": {
    "objective": "A brass telegraph key and lamp sit on the 3D desk and the wire asks for one letter at a time. Roll onto the KEY pad and off again quickly for a dot, dwell on it longer for a dash: the symbol is decided by how long your head stays, not by where you go. Send the letter's full dot-dash pattern in order; one wrong symbol garbles the letter and the wire asks again from the start. The readout shows the target pattern and what you have keyed so far. Three letters sent clean bank the layer, and later letters mix dots and dashes. Reach 12 points before the 110 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D morsekey map geometry in the three.js scene, 3 obstacles, tick 94 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 110 s.",
    "special": "Dwell-time encoding: symbol identity comes from contact duration on one pad, a timing channel instead of a spatial one.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011195-snake-morse-telegraph-key",
    "📡 Snake Morse Telegraph Key",
    "Key dots and dashes by dwell time on the pad to send the target letter.",
    94,
    3,
    1,
    1,
    1,
    0,
    110,
    12,
    0
  ]
};
