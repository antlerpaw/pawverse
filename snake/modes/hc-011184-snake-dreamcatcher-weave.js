// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011184-snake-dreamcatcher-weave",
  "label": "🕸️ Snake Dreamcatcher Weave",
  "family": "dreamcatcher",
  "desc": "Weave the web spoke by spoke in angular order, ring after ring toward the centre.",
  "tempo": 1.0,
  "rules": {
    "objective": "A great hoop stands upright over the 3D clearing with eight spokes radiating from its rim, each spoke footed by a glowing ring on the ground. Weave the web by visiting the spoke rings in strict angular order around the hoop: the next spoke to weave glows brightest. Touching any other spoke tangles the thread and unravels your last stitch. Finishing all eight spokes completes one web ring and the weave steps inward to a smaller ring, where the same angular order must be walked again without a tangle. Weave two full rings to close the catcher. Reach 12 points before the 105 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the dreamcatcher layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D dreamcatcher map geometry in the three.js scene, 4 obstacles, tick 100 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 105 s.",
    "special": "Cyclic order traversal with backtracking penalty: the path itself is the pattern, each step must be the angular successor of the last, and errors unwind progress instead of merely scoring zero.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011184-snake-dreamcatcher-weave",
    "🕸️ Snake Dreamcatcher Weave",
    "Weave the web spoke by spoke in angular order, ring after ring toward the centre.",
    100,
    4,
    1,
    1,
    1,
    0,
    105,
    12,
    0
  ]
};
