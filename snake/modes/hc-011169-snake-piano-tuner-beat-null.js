// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011169-snake-piano-tuner-beat-null",
  "label": "🎹 Snake Piano Tuner Beat Null",
  "family": "pianotune",
  "desc": "Turn the peg sharp or flat until the beats slow to silence, then lock.",
  "tempo": 0.94,
  "rules": {
    "objective": "A piano string sits off pitch and its beat pulse flashes fast when it is far out, slow when it is close. Nudge the tuning peg on the SHARP and FLAT pads: each nudge moves the pitch a few cents and the beat rate answers immediately. When the beats crawl, park on LOCK to set the pin. Locking while beats still race slips the pin and the string drifts further. Tune two strings, the second starts sharper. Reach 12 points before the 100 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the pianotune layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D pianotune map geometry in the three.js scene, 3 obstacles, tick 107 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 100 s.",
    "special": "Nulling by beat rate: the feedback is a frequency that falls to zero at the target, so you steer by listening to a rate, not by reading a position.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011169-snake-piano-tuner-beat-null",
    "🎹 Snake Piano Tuner Beat Null",
    "Turn the peg sharp or flat until the beats slow to silence, then lock.",
    107,
    3,
    16,
    1,
    1,
    0,
    100,
    12,
    0
  ]
};
