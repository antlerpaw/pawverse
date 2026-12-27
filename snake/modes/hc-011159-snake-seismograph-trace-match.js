// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011159-snake-seismograph-trace-match",
  "label": "📈 Snake Seismograph Trace Match",
  "family": "seismograph",
  "desc": "Stomp low, mid and high pads to redraw the quake trace.",
  "tempo": 1.02,
  "rules": {
    "objective": "The drum shows a five spike trace of low, mid and high amplitudes. Stomp the matching amplitude pads in order to redraw it with your own needle; a wrong amplitude flatlines the trace and the pattern restarts. Finish the whole trace and the quake is located. Reach 12 points before the 100 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the seismograph layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D seismograph map geometry in the three.js scene, 3 obstacles, tick 99 ms, flags 9 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 100 s.",
    "special": "Amplitude pattern replication: three heights, five spikes, exact order.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011159-snake-seismograph-trace-match",
    "📈 Snake Seismograph Trace Match",
    "Stomp low, mid and high pads to redraw the quake trace.",
    99,
    3,
    9,
    1,
    1,
    0,
    100,
    12,
    0
  ]
};
