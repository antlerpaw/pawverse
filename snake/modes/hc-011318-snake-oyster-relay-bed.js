// New era handcrafted per-mode rules file, swarm batch 32 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011318-snake-oyster-relay-bed",
  "label": "🦪 Snake Oyster Relay Bed",
  "family": "oysterrelay",
  "desc": "Lay the cultch, set the spat, relay twice to clean water, dredge the market oysters.",
  "tempo": 0.98,
  "rules": {
    "objective": "The oyster bed waits under the tide and the snake head works the dredge boat. Lay clean cultch shell, let the spat set on it, relay the young stock twice to cleaner growing water, then dredge market oysters. A third relay stresses the stock and the bed is lost.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D oysterrelay map geometry in the three.js scene, 6 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "OYSTER: CULTCH lays the shell bed. SPAT only sets on laid cultch. RELAY moves the stock to clean water, twice to grow and a third relay kills it. DREDGE banks only twice-relayed oysters.",
    "study": "New mechanic, no variant and no reskin, swarm batch 32 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Cultch laid",
      "hint": "Cultch laid - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Spat set",
      "hint": "Spat set - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Stock relayed",
      "hint": "Stock relayed - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Oysters dredged",
      "hint": "Oysters dredged - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "oysterrelay",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011318-snake-oyster-relay-bed",
    "🦪 Snake Oyster Relay Bed",
    "Lay the cultch, set the spat, relay twice to clean water, dredge the market oysters.",
    98,
    6,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
