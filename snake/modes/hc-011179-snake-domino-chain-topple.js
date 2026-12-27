// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011179-snake-domino-chain-topple",
  "label": "🁢 Snake Domino Chain Topple",
  "family": "dominotopple",
  "desc": "Slide the stray domino back into the arc, then nudge the first and watch the chain fall.",
  "tempo": 1.02,
  "rules": {
    "objective": "Eight tall dominoes stand in a shallow arc across the 3D hall, but one domino has been knocked sideways out of the line, leaving a gap too wide for the fall to jump. Steer onto the glowing ring under the stray domino to slide it back into the arc, then cross to the NUDGE pad and tip the first domino. The topple wave runs domino to domino only if every gap is inside falling reach. Nudge too early and the chain dies at the gap, the fallen dominoes stand back up, and you walk the arc again. Complete two full chain falls. Reach 12 points before the 105 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the dominotopple layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D dominotopple map geometry in the three.js scene, 4 obstacles, tick 100 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.02, clock 105 s.",
    "special": "Chain propagation with a single repairable break: the skill is inspecting the whole arc for the one gap that stops propagation before committing to the irreversible nudge, not timing a moving target.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011179-snake-domino-chain-topple",
    "🁢 Snake Domino Chain Topple",
    "Slide the stray domino back into the arc, then nudge the first and watch the chain fall.",
    100,
    4,
    16,
    1,
    1,
    0,
    105,
    12,
    0
  ]
};
