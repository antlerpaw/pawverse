// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011152-snake-elevator-dispatch",
  "label": "🛗 Snake Elevator Dispatch",
  "family": "elevator",
  "desc": "Queue floor calls and dispatch the one slow lift to serve passengers in order.",
  "tempo": 0.98,
  "rules": {
    "objective": "One slow lift serves a five floor tower and passengers keep calling. Step on a floor call pad to queue that floor: the lift serves calls strictly first in, first out, trundling past floors it cannot stop at while a call ahead of it waits. Queue at most two calls, so dispatch order is a real decision, and a served passenger only counts when the doors open at their floor. Reach 12 points before the 110 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the elevator layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D elevator map geometry in the three.js scene, 4 obstacles, tick 99 ms, flags 33 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 110 s.",
    "special": "Queue dispatch mechanic: a single slow server with a two call FIFO queue, planning beats reacting.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011152-snake-elevator-dispatch",
    "🛗 Snake Elevator Dispatch",
    "Queue floor calls and dispatch the one slow lift to serve passengers in order.",
    99,
    4,
    33,
    1,
    1,
    0,
    110,
    12,
    0
  ]
};
