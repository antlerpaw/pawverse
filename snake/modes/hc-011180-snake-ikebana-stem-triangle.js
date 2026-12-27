// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011180-snake-ikebana-stem-triangle",
  "label": "🌸 Snake Ikebana Stem Triangle",
  "family": "ikebana",
  "desc": "Lean the three stems to the target angles so the arrangement forms its triangle.",
  "tempo": 0.96,
  "rules": {
    "objective": "A low vase sits in the middle of the 3D tatami stage holding three stems: tall heaven, medium human and short earth. Each stem leans to one of four angles, and visiting its pad at the foot of the vase clicks that stem one lean further. A ghost triangle above the vase shows the target lean of every stem for this arrangement. There is no partial credit for two stems: the composition only reads as a triangle when all three leans match at once, and overshooting a stem means clicking it all the way around again. Compose two arrangements. Reach 12 points before the 110 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the ikebana layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D ikebana map geometry in the three.js scene, 3 obstacles, tick 104 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96, clock 110 s.",
    "special": "Simultaneous three-variable composition matching: each pad changes only one stem, so the puzzle is planning click counts for three cyclic angles until the whole triangle agrees, unlike single-target aiming.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011180-snake-ikebana-stem-triangle",
    "🌸 Snake Ikebana Stem Triangle",
    "Lean the three stems to the target angles so the arrangement forms its triangle.",
    104,
    3,
    1,
    1,
    1,
    0,
    110,
    12,
    0
  ]
};
