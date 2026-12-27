// New era handcrafted per-mode rules file, hourly swarm 2026-12-27 14:13.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011199-snake-knitting-stitch-pattern",
  "label": "🧶 Snake Knitting Stitch Pattern",
  "family": "knitting",
  "desc": "Work the chart stitch by stitch, knit and purl, then turn the work and read it backwards.",
  "tempo": 1.0,
  "rules": {
    "objective": "A knitting chart shows a row of eight stitches, K for knit and P for purl, and your head works the needles. Stand on KNIT or PURL to work the next stitch: the fabric grows a bump for purl and a smooth V for knit. One wrong stitch drops the row and you unravel back to the start of the row. Finish the row and the work turns: the second row must be read right to left, exactly as real knitting turns, and knit and purl swap their faces. Two clean rows bank the layer. Reach 12 points before the 120 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D knitting map geometry in the three.js scene, 3 obstacles, tick 100 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 120 s.",
    "special": "Chart-following with work turning: the second row reverses reading direction and inverts stitch faces.",
    "study": "New mechanic, no variant and no reskin, hourly swarm batch 2026-12-27 14:13. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011199-snake-knitting-stitch-pattern",
    "🧶 Snake Knitting Stitch Pattern",
    "Work the chart stitch by stitch, knit and purl, then turn the work and read it backwards.",
    100,
    3,
    0,
    1,
    1,
    0,
    120,
    12,
    0
  ]
};
