// New era handcrafted per-mode rules file (rewrite batch 21, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "aquarium-night-round",
  "name": "🐠 Aquarium Night Round",
  "desc": "Torch, bucket, rays to feed and a deer at the shark tunnel. Mirror controls, fast dash, collect 13.",
  "family": "aquarium-night-round",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 1.08,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "mirror": true,
    "goldenValue": 3,
    "goldenChance": 0
  },
  "rules": {
    "objective": "Collect bones in the aquarium-night-round arena while 6 deer defend the meadow and the special system below keeps changing the route. Torch, bucket, rays to feed and a deer at the shark tunnel. Mirror controls, fast dash, collect 13.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D aquarium after closing: glowing tanks along both walls, shark tunnel arch, ray pool with feeding bucket and torch pools on wet tiles. 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Mirror controls in the tunnel glass: left is right where the sharks cruise overhead, so steer by the tank lights, not by instinct. Every ten seconds the night keeper taps the ray pool glass: stand in a torch ring and your dash returns as the rays flap up for food. Feed from the dry side and the bucket stays full. Thirteen bones, fast dash, one deer still watching the tunnel.",
    "phases": ["torch round", "ray pool feed", "tunnel check"],
    "props": ["glowing tanks", "shark tunnel arch", "ray pool", "feeding bucket"]
  },
  "system": {
    "kind": "aquarium-night-round",
    "interval": 10,
    "label": "🐠 Aquarium Night Round"
  }
};
