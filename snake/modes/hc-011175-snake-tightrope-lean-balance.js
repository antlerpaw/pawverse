// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011175-snake-tightrope-lean-balance",
  "label": "🎪 Snake Tightrope Lean Balance",
  "family": "tightrope",
  "desc": "Cross the rope checkpoint to checkpoint while countering a growing lean.",
  "tempo": 1.0,
  "rules": {
    "objective": "A rope stretches across the 3D arena between two towers, with three checkpoint rings along it. A lean meter drifts left or right with every gust and the drift accelerates the longer it goes uncorrected. Touching the LEFT or RIGHT counterweight pad at either end pushes the lean back the other way, but overcorrect and the lean swings past centre and builds on the opposite side. A checkpoint only counts if you cross it while the lean sits inside the green band. Cross all three checkpoints balanced, then walk back the other way with stronger gusts. Reach 12 points before the 105 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the tightrope layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tightrope map geometry in the three.js scene, 2 obstacles, tick 102 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0, clock 105 s.",
    "special": "Unstable equilibrium control: the lean is an integrator that runs away on its own, so small early corrections beat large late ones and overcorrection is its own failure mode.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011175-snake-tightrope-lean-balance",
    "🎪 Snake Tightrope Lean Balance",
    "Cross the rope checkpoint to checkpoint while countering a growing lean.",
    102,
    2,
    1,
    1,
    1,
    0,
    105,
    12,
    0
  ]
};
