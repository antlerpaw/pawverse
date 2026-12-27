// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011131-snake-firefly-jar-fade",
  "label": "🫙 Snake Firefly Jar Fade",
  "family": "fireflyjar",
  "desc": "Catch three fireflies and jar them before their light fades.",
  "tempo": 1.12,
  "rules": {
    "objective": "Fireflies blink over the meadow and fade a few seconds after you catch each one. Gather three and reach the jar ring while they still glow. Reach 12 points before the 85 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the fireflyjar layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D fireflyjar map geometry in the three.js scene, 4 obstacles, tick 88 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.12, clock 85 s.",
    "special": "Fading cargo: carried light decays, so the jar trip is timed from the first catch, not the last, and detours cost the whole jar.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011131-snake-firefly-jar-fade",
    "🫙 Snake Firefly Jar Fade",
    "Catch three fireflies and jar them before their light fades.",
    88,
    4,
    2,
    1,
    1,
    0,
    85,
    12,
    0
  ]
};
