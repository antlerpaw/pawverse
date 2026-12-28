// New era handcrafted per-mode rules file (rewrite batch 50, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "coral-fragment-nursery",
  "name": "🪸 Coral Fragment Nursery",
  "desc": "The coral fragment nursery glows blue and the herd keeps headbutting the frag racks. Collect 12 bones while 5 deer charge past the frag plug tray.",
  "family": "coral-fragment-nursery",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.15,
    "playerSpeed": 1.01,
    "deerSpeed": 0.91,
    "chargeEvery": 0.93,
    "chargeSpeed": 0.97,
    "telegraph": 0.95,
    "invuln": 2.1,
    "goldenChance": 0.3,
    "goldenValue": 2
  },
  "rules": {
    "objective": "Collect 12 bones in the coral-fragment-nursery arena while 5 deer defend the meadow and the special system below keeps changing the route. The coral fragment nursery glows blue and the herd keeps headbutting the frag racks. Collect 12 bones while 5 deer charge past the frag plug tray.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D coral fragment nursery: frag plug trays, glowing coral racks, dosing pumps and blue nursery tanks. 5 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.95 seconds.",
    "special": "Frag glued: every eight seconds polyps close and frag plugs tip off the rack, stand in a rack ring to glue the fragment down, polyps open blue, your dash returns and the nursery glows calm.",
    "phases": [
      "polyps closing",
      "frag glued",
      "nursery glowing"
    ],
    "props": [
      "frag plug trays",
      "coral racks",
      "dosing pumps",
      "nursery tanks"
    ]
  },
  "system": {
    "kind": "coral-fragment-nursery",
    "interval": 8,
    "label": "🪸 Coral Fragment Nursery"
  }
};
