// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011101-snake-orbital-slingshot",
  "label": "🪐 Snake Orbital Slingshot",
  "family": "slingshot",
  "desc": "Ride the gravity ring around the planet and exit on the tangent.",
  "tempo": 1.05,
  "rules": {
    "objective": "A banded planet hangs over the centre of the true 3D map with a glowing orbit ring around it and a tangent exit gate on the far side. Enter the ring and keep your head inside the band for a full lap: the planet slingshots you, and crossing the exit gate right after a completed lap banks the assist. Leave the band early and the lap is wasted, gravity keeps the change. Reach 11 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the slingshot layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D slingshot map geometry in the three.js scene, 5 obstacles, tick 90 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.05, clock 90 s.",
    "special": "Gravity assist, not a portal: the lap must be continuous, head inside the orbit band the whole way round, and the exit only pays in the seconds after a finished lap. Your body trails across the ring like a comet tail and still kills you, so plan the entry angle before the planet takes you. Each clean slingshot also spins the planet faster and narrows the safe band a little.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011101-snake-orbital-slingshot",
    "🪐 Snake Orbital Slingshot",
    "Ride the gravity ring around the planet and exit on the tangent.",
    90,
    5,
    32,
    1,
    1,
    0,
    90,
    11,
    0
  ]
};
