// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011185-snake-satellite-docking-rcs",
  "label": "🛰️ Snake Satellite Docking RCS",
  "family": "docking",
  "desc": "Null range, closing speed and lateral offset with RCS pulses, then dock soft.",
  "tempo": 0.98,
  "rules": {
    "objective": "A station hangs over the 3D dock with a glowing capture ring. Your capsule starts far left, drifting. Stand on THRUST to add closing speed, BRAKE to kill it, and NUDGE to cancel the sideways offset that keeps growing as you approach. Range, closing speed and offset are read out together because docking is a three-variable problem: arrive at the ring fast and you bounce off, arrive aligned but too slow and station-keeping drift pushes you away, arrive centred but offset and the capture latches miss. Soft capture needs range near zero, speed inside the green band and offset under the latch limit at the same moment. Two soft captures bank the layer. Reach 12 points before the 110 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D docking map geometry in the three.js scene, 4 obstacles, tick 98 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 110 s.",
    "special": "Three-variable rendezvous control: position, velocity and lateral offset must be nulled together, and every correction pulse trades one against the others.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011185-snake-satellite-docking-rcs",
    "🛰️ Snake Satellite Docking RCS",
    "Null range, closing speed and lateral offset with RCS pulses, then dock soft.",
    98,
    4,
    2,
    1,
    1,
    0,
    110,
    12,
    0
  ]
};
