// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011138-snake-semaphore-flag-code",
  "label": "🚩 Snake Semaphore Flag Code",
  "family": "semaphore",
  "desc": "Match both semaphore arms to the ghost signal, then confirm.",
  "tempo": 1.04,
  "rules": {
    "objective": "A ghost signalman on the tower holds two flags at fixed angles. Left and right pads each rotate your matching arm one of eight positions, and only the exact pair spells the signal. Confirm in the ring to bank it and receive the next signal. Reach 11 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the semaphore layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D semaphore map geometry in the three.js scene, 4 obstacles, tick 96 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 90 s.",
    "special": "Two-arm code matching: each arm is set separately, a correct left arm with a wrong right arm spells nothing, so both states must be held at once.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011138-snake-semaphore-flag-code",
    "🚩 Snake Semaphore Flag Code",
    "Match both semaphore arms to the ghost signal, then confirm.",
    96,
    4,
    1,
    1,
    1,
    0,
    90,
    11,
    0
  ]
};
