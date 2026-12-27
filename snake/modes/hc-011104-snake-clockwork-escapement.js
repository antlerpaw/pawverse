// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011104-snake-clockwork-escapement",
  "label": "⚙️ Snake Clockwork Escapement",
  "family": "escapement",
  "desc": "Two pendulum gates swing out of phase. Thread them on the tick.",
  "tempo": 1.08,
  "rules": {
    "objective": "A clockwork wall splits the map with two pendulum gates swinging out of phase, one fast, one slow, each with a brass bob and a glowing gap ring. Pass through a gap ring while its pendulum is at the top of the swing and the escapement clicks you through. The gears only pay for clean timing, not for camping in the doorway. Reach 11 points before the 85 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the escapement layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D escapement map geometry in the three.js scene, 6 obstacles, tick 88 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 85 s.",
    "special": "Two rhythms at once: the fast gate rewards reflexes, the slow gate rewards patience, and alternating gates pays a combo because the clock likes variety. The bobs are decoration, the gap rings are the truth, and your own tail through the doorway is still a wall you built yourself.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011104-snake-clockwork-escapement",
    "⚙️ Snake Clockwork Escapement",
    "Two pendulum gates swing out of phase. Thread them on the tick.",
    88,
    6,
    32,
    1,
    1,
    0,
    85,
    11,
    0
  ]
};
