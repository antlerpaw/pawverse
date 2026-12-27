// New era handcrafted per-mode rules file (rewrite batch 15, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "perfumery-first-blend",
  "name": "🌸 Perfumery First Blend",
  "desc": "One drop too many and the whole meadow smells of roses. Bones expire in 11s, collect 13.",
  "family": "perfumery-first-blend",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1.06,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "boneLifetime": 11
  },
  "rules": {
    "objective": "Collect bones in the perfumery-first-blend arena while 6 deer defend the meadow and the special system below keeps changing the route. One drop too many and the whole meadow smells of roses. Bones expire in 11s, collect 13.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D perfumery-first-blend map geometry stands in the three.js meadow: copper alembic still with swan neck, rose beds in pink rows, glass bottle shelf in six tints, three scent rings on the blending floor. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The first blend is balanced on a knife edge of rose, cedar and one drop too many. Bones expire in eleven seconds, so the scent trail is always fading while six deer follow their noses. Every eight seconds the perfumer rings the blending bell: dash through a pink scent ring at that moment and the fresh spritz returns your dash and wraps you in brief invulnerability. Stand still admiring the bottle shelf and the herd admires you back, with antlers.",
    "phases": [
      "top note: grab expiring bones fast",
      "heart note: dash a scent ring on the bell",
      "base note: spend invulnerability crossing the herd"
    ],
    "props": [
      "copper alembic still with swan neck",
      "rose beds in pink rows",
      "glass bottle shelf in six tints",
      "three scent rings on the blending floor"
    ]
  },
  "system": {
    "kind": "perfumery-first-blend",
    "interval": 8,
    "label": "🌸 Perfumery First Blend"
  }
};
