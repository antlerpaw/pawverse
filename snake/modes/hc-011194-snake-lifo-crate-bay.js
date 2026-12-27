// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011194-snake-lifo-crate-bay",
  "label": "📦 Snake LIFO Crate Bay",
  "family": "lifostack",
  "desc": "The wanted crate is buried in the stack, pop crates aside and push them back in order.",
  "tempo": 1.0,
  "rules": {
    "objective": "Four crates stand in a single 3D bay stack, so only the top crate can move: last in, first out. The order ticket asks for a crate buried in the middle. Stand on POP to lift the top crate onto the side pile, repeat until the wanted crate is on top, stand on TAKE to ship it, then PUSH BACK the side pile in the reverse order it came off or the bay is left scrambled for the next ticket. Taking a crate that is not on the ticket is refused, and popping an empty bay wastes the trip. Two tickets shipped with the bay restored bank the layer. Reach 12 points before the 105 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D lifostack map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 105 s.",
    "special": "Stack discipline: access is last-in-first-out, so retrieval cost is the burial depth and restoration order is forced by the side pile.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011194-snake-lifo-crate-bay",
    "📦 Snake LIFO Crate Bay",
    "The wanted crate is buried in the stack, pop crates aside and push them back in order.",
    98,
    5,
    16,
    1,
    1,
    0,
    105,
    12,
    0
  ]
};
