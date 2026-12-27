// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011174-snake-waggle-dance-decode",
  "label": "🐝 Snake Waggle Dance Decode",
  "family": "waggle",
  "desc": "Read the bee angle and waggle count, then visit the flower she is describing.",
  "tempo": 0.96,
  "rules": {
    "objective": "A scout bee dances on the 3D comb at the centre of the arena. Her straight run points at an angle from the sun line, which encodes the bearing of a flower patch, and the number of waggles in the run encodes its distance band. Six flower pads ring the comb at different bearings and distances. Steer to the one flower that matches both the angle and the waggle count. The right flower bursts into pollen and the bee dances a new bearing. A wrong flower is a decoy patch with no nectar and the bee repeats the dance faster, so guessing costs clock. Decode two dances clean. Reach 12 points before the 110 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the waggle layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D waggle map geometry in the three.js scene, 4 obstacles, tick 104 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 110 s.",
    "special": "Symbolic decoding: a polar coordinate is transmitted as an angle plus a count, and the player must convert that code into a destination among look-alike options.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011174-snake-waggle-dance-decode",
    "🐝 Snake Waggle Dance Decode",
    "Read the bee angle and waggle count, then visit the flower she is describing.",
    104,
    4,
    32,
    1,
    1,
    0,
    110,
    12,
    0
  ]
};
