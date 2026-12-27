// New era handcrafted per-mode rules file (rewrite batch 23, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "clock-tower-mechanism",
  "name": "🕰️ Clock Tower Mechanism",
  "desc": "Oil the gears before the hour strikes and the herd startles. Bones expire in 12s, collect 14, fast charges.",
  "family": "clock-tower-mechanism",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 14,
    "boneCount": 5,
    "dashCd": 1.25,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.8,
    "chargeSpeed": 1,
    "telegraph": 0.8,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "boneLifetime": 12
  },
  "rules": {
    "objective": "Collect bones in the clock-tower-mechanism arena while 7 deer defend the meadow and the special system below keeps changing the route. Oil the gears before the hour strikes and the herd startles. Bones expire in 12s, collect 14, fast charges.",
    "win": "Reach 14 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D clock tower mechanism room: great gear wheels, pendulum swinging over the floor, bell and winding drum. 5 bones on the field, dash cooldown 1.25 seconds and deer charge telegraph 0.8 seconds, bones expire in 12 seconds, fast charges.",
    "special": "Oil the gears: every ten seconds the escapement ticks loud and the pendulum sweeps the room, stand in a gear ring clear of the swing and your dash returns. Bones expire in twelve seconds, so never cross the room for a stale one. Fourteen bones, seven deer, fast charges.",
    "phases": [
      "gears oiled",
      "pendulum sweep",
      "hour strike"
    ],
    "props": [
      "great gears",
      "pendulum",
      "bell",
      "winding drum"
    ]
  },
  "system": {
    "kind": "clock-tower-mechanism",
    "interval": 10,
    "label": "🕰️ Clock Tower Mechanism"
  }
};
