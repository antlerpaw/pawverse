// New era handcrafted per-mode rules file, swarm batch 56 2026-12-29.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011462-snake-oscilloscope-trace-graticule",
  "label": "✨ Snake Oscilloscope Trace Graticule",
  "family": "oscilloscope",
  "desc": "Focus the beam, set the volts, lock the trigger, read the wave.",
  "tempo": 1.02,
  "rules": {
    "objective": "An oscilloscope sweeps an electron beam across a phosphor screen at a chosen timebase while the signal deflects it vertically; without a trigger level crossing the same point each sweep, the waveform walks sideways and any reading is a guess.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D oscilloscope map geometry in the three.js scene, 6 obstacles, tick 94 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 120 s.",
    "special": "OSCILLOSCOPE: FOCUS x1 VOLTS x2 TRIGGER x1 READ x1. FOCUS REFUSED - NO BEAM YET. DIVISIONS COUNTED OFF A BLUR. READ A WALKING TRACE. Two rounds bank 3 bonus points.",
    "study": "New mechanic, no variant and no reskin, swarm batch 56 2026-12-29. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Beam Sharp On The Glass",
      "hint": "Beam Sharp On The Glass - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Volts Per Division Set",
      "hint": "Volts Per Division Set - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Trigger Locked Still",
      "hint": "Trigger Locked Still - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Waveform Read True",
      "hint": "Waveform Read True - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "oscilloscope",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011462-snake-oscilloscope-trace-graticule",
    "✨ Snake Oscilloscope Trace Graticule",
    "Focus the beam, set the volts, lock the trigger, read the wave.",
    94,
    6,
    32,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
