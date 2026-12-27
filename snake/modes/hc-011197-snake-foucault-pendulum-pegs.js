// New era handcrafted per-mode rules file, hourly swarm 2026-12-27 14:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011197-snake-foucault-pendulum-pegs",
  "label": "🕰️ Snake Foucault Pendulum Pegs",
  "family": "foucault",
  "desc": "Precess the swing plane onto each peg and let the bob knock it down at full swing.",
  "tempo": 0.98,
  "rules": {
    "objective": "A long pendulum swings in a plane that slowly precesses as the Earth turns under it, and eight pegs stand around the rim. The bob only reaches a peg at the extreme of its swing and only when the swing plane points at that peg. Stand on PUSH to precess the plane faster, stand on HOLD to nearly stop it, and time the arrival so plane and peg meet at full swing: overshoot and you must wait for the plane to come all the way round. Knock down four pegs in rim order to bank the layer. Reach 12 points before the 120 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D foucault map geometry in the three.js scene, 3 obstacles, tick 102 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "Rotating swing-plane geometry: the control is the precession rate of a plane, and the hit needs plane angle and swing phase to coincide.",
    "study": "New mechanic, no variant and no reskin, hourly swarm batch 2026-12-27 14:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011197-snake-foucault-pendulum-pegs",
    "🕰️ Snake Foucault Pendulum Pegs",
    "Precess the swing plane onto each peg and let the bob knock it down at full swing.",
    102,
    3,
    2,
    1,
    1,
    0,
    120,
    12,
    0
  ]
};
