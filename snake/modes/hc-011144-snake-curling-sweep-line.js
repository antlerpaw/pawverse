// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011144-snake-curling-sweep-line",
  "label": "🥌 Snake Curling Sweep Line",
  "family": "curlingsweep",
  "desc": "Launch the curling stone, sweep to extend it, brake to stop in the house.",
  "tempo": 0.94,
  "rules": {
    "objective": "Enter the launch ring and the stone slides down the ice toward the house, curling sideways as it slows. Sweep pads on alternating sides polish the ice ahead of the stone and cut its friction, the same pad twice in a row does nothing, and the brake pad roughens the ice to kill speed. Judge the launch strength shown by the stone glow and stop inside the house rings. Reach 12 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the curlingsweep layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D curlingsweep map geometry in the three.js scene, 4 obstacles, tick 103 ms, flags 33 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 95 s.",
    "special": "Friction control after launch: alternating sweeps extend the slide, braking shortens it, final resting distance is the score.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011144-snake-curling-sweep-line",
    "🥌 Snake Curling Sweep Line",
    "Launch the curling stone, sweep to extend it, brake to stop in the house.",
    103,
    4,
    33,
    1,
    1,
    0,
    95,
    12,
    0
  ]
};
