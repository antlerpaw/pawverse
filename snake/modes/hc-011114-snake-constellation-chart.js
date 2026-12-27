// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011114-snake-constellation-chart",
  "label": "🔭 Snake Constellation Chart",
  "family": "constellation",
  "desc": "Connect the lit stars in chart order before the dome rotates.",
  "tempo": 0.94,
  "rules": {
    "objective": "Four stars hang over the observatory floor and the chart lights them in a sequence. Touch each star ring in order to draw the constellation line with your own body. Reach 10 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 10 points. The fastest line plays the constellation layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D constellation map geometry in the three.js scene, 4 obstacles, tick 96 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94, clock 90 s.",
    "special": "The chart rotates its starting star every round, so memorised routes fail. Your body is the drawn line, and crossing your own line is still tail death, astronomy is not forgiving.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011114-snake-constellation-chart",
    "🔭 Snake Constellation Chart",
    "Connect the lit stars in chart order before the dome rotates.",
    96,
    4,
    2,
    1,
    1,
    0,
    90,
    10,
    0
  ]
};
