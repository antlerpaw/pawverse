// New era handcrafted per-mode rules file, swarm 2026-12-27 15:15.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011209-snake-fresnel-lens-rotation",
  "label": "🔦 Snake Fresnel Lens Rotation",
  "family": "fresnel",
  "desc": "Rotate the prism lens so the beam sweeps the reef gap, never the rocks.",
  "tempo": 0.98,
  "rules": {
    "objective": "A lighthouse lens of stacked prism rings turns above a reef. Two pads nudge the lens rotation a step each way; the beam must cross the safe gap between two rock stacks while a boat crosses, and sweeping the beam across the rocks dazzles nobody and wastes the rotation. Line the beam up twice, the second crossing faster, to bank the layer. Reach 13 points before the 120 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 13 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D fresnel map geometry in the three.js scene, 4 obstacles, tick 104 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "Rotating beam alignment: a moving angular window must meet a moving boat, step nudges only.",
    "study": "New mechanic, no variant and no reskin, swarm batch 2026-12-27 15:15. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011209-snake-fresnel-lens-rotation",
    "🔦 Snake Fresnel Lens Rotation",
    "Rotate the prism lens so the beam sweeps the reef gap, never the rocks.",
    104,
    4,
    0,
    1,
    1,
    0,
    120,
    13,
    0
  ]
};
