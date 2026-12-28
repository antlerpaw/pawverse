// New era handcrafted per-mode rules file, swarm batch 38 2026-12-28.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011354-snake-cloisonne-wire-cells",
  "label": "🔷 Snake Cloisonne Wire Cells",
  "family": "cloisonne",
  "desc": "Bend the wire cells, solder them down, fill the enamel, fire it glassy.",
  "tempo": 0.98,
  "rules": {
    "objective": "The copper blank waits and the snake head bends flat silver wire on edge. Bend three cells, solder the walls to the blank, fill each cell with enamel paste, and fire until the glass melts level. Paste in unsoldered cells slumps out, and firing unfilled cells burns the wires loose.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D cloisonne map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "CLOISONNE: BEND makes a cell, three cells fill the design. SOLDER fixes the walls, FILL only holds in soldered cells and needs two fills. FIRE banks the piece only soldered and filled twice, otherwise the enamel slumps.",
    "study": "New mechanic, no variant and no reskin, swarm batch 38 2026-12-28. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Wire bent",
      "hint": "Wire bent - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Cells soldered",
      "hint": "Cells soldered - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Enamel filled",
      "hint": "Enamel filled - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Fired glassy",
      "hint": "Fired glassy - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "cloisonne",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011354-snake-cloisonne-wire-cells",
    "🔷 Snake Cloisonne Wire Cells",
    "Bend the wire cells, solder them down, fill the enamel, fire it glassy.",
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
