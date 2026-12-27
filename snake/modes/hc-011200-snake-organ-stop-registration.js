// New era handcrafted per-mode rules file, hourly swarm 2026-12-27 14:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011200-snake-organ-stop-registration",
  "label": "🎹 Snake Organ Stop Registration",
  "family": "organstops",
  "desc": "Draw exactly the stops the registration asks for, no more, then play the chord.",
  "tempo": 0.96,
  "rules": {
    "objective": "A pipe organ console has four stops, Principal, Flute, String and Trumpet, each toggled by standing on its knob pad. The score asks for a registration, a named combination like Principal plus Flute for a soft verse or Trumpet alone for a fanfare. Draw exactly that set: a missing stop sounds thin, an extra stop muddies it, and both are judged when you stand on PLAY. Two correct registrations, the second with three stops, bank the layer. Reach 13 points before the 125 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 13 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D organstops map geometry in the three.js scene, 4 obstacles, tick 104 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 125 s.",
    "special": "Exact subset selection: the judged state is a set of toggles, and both missing and extra elements fail.",
    "study": "New mechanic, no variant and no reskin, hourly swarm batch 2026-12-27 14:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011200-snake-organ-stop-registration",
    "🎹 Snake Organ Stop Registration",
    "Draw exactly the stops the registration asks for, no more, then play the chord.",
    104,
    4,
    16,
    1,
    1,
    0,
    125,
    13,
    0
  ]
};
