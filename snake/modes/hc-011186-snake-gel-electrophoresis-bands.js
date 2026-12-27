// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011186-snake-gel-electrophoresis-bands",
  "label": "🧬 Snake Gel Electrophoresis Bands",
  "family": "gelbands",
  "desc": "Run the gel so DNA bands separate by size, stop when the target band hits the gate.",
  "tempo": 1.0,
  "rules": {
    "objective": "A translucent gel slab stands in the 3D lab with four wells and four DNA bands of different fragment sizes. Stand on VOLT+ to raise the field and VOLT- to lower it; while the field runs, small fragments migrate fast and large ones crawl, so the bands separate by size exactly as on a real gel. The target band must be stopped inside the glowing gate: cut the field with the STOP pad at the right moment. Run too long and the target band runs off the end of the gel and the sample is lost; stop too early and the bands have not separated enough to read. Two clean separations bank the layer. Reach 12 points before the 105 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D gelbands map geometry in the three.js scene, 3 obstacles, tick 100 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 105 s.",
    "special": "Size-dependent migration rates under a shared field: one control drives four bands at four speeds, and the skill is stopping time, not steering.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011186-snake-gel-electrophoresis-bands",
    "🧬 Snake Gel Electrophoresis Bands",
    "Run the gel so DNA bands separate by size, stop when the target band hits the gate.",
    100,
    3,
    16,
    1,
    1,
    0,
    105,
    12,
    0
  ]
};
