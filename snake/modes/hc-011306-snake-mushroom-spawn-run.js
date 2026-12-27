// New era handcrafted per-mode rules file, swarm batch 30 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011306-snake-mushroom-spawn-run",
  "label": "🍄 Snake Mushroom Spawn Run",
  "family": "spawnrun",
  "desc": "Pasteurize the straw, inoculate, mist for humidity, harvest before contamination.",
  "tempo": 0.98,
  "rules": {
    "objective": "Straw bales steam in the mushroom house and the snake head works the fork. Pasteurize twice before inoculating spawn, mist to keep humidity up while the mycelium runs, and harvest only a fully colonised bale. Mist a third time and green contamination takes the whole bale.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D spawnrun map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "SPAWN RUN: PASTEURIZE twice, then INOCULATE starts colonisation. MIST raises humidity and colonisation together, but a third mist before harvest contaminates the bale and resets it. HARVEST banks only at full colonisation with humidity still above zero.",
    "study": "New mechanic, no variant and no reskin, swarm batch 30 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Straw pasteurized",
      "hint": "Straw pasteurized - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Spawn inoculated",
      "hint": "Spawn inoculated - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Mycelium running",
      "hint": "Mycelium running - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Flush harvested",
      "hint": "Flush harvested - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "spawnrun",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011306-snake-mushroom-spawn-run",
    "🍄 Snake Mushroom Spawn Run",
    "Pasteurize the straw, inoculate, mist for humidity, harvest before contamination.",
    98,
    5,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
