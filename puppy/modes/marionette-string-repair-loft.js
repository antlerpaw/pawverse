// New era handcrafted per-mode rules file (rewrite batch 45, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "marionette-string-repair-loft",
  "name": "🎭 Marionette String Repair Loft",
  "desc": "Someone is pulling strings in the marionette string repair loft, and the herd dances on cue. Collect 13 bones while 6 deer charge past the control bar hook.",
  "family": "marionette-string-repair-loft",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 6,
    "dashCd": 1.10,
    "playerSpeed": 1.03,
    "deerSpeed": 0.94,
    "chargeEvery": 0.90,
    "chargeSpeed": 1.00,
    "telegraph": 0.92,
    "invuln": 2.0,
    "internEvery": 10
},
  "rules": {
  "objective": "Collect 13 bones in the marionette-string-repair-loft arena while 6 deer defend the meadow and the special system below keeps changing the route. Someone is pulling strings in the marionette string repair loft, and the herd dances on cue. Collect 13 bones while 6 deer charge past the control bar hook.",
  "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D marionette string repair loft: a control bar rack, hanging marionettes, a string spool wall and a repair bench. 6 bones on the field, dash cooldown 1.10 seconds and deer charge telegraph 0.92 seconds.",
  "special": "String tangle cue: every nine seconds the loft strings pull taut and the herd dances on cue toward the control bars, stand in a spool ring to rethread the lead marionette, the strings slacken, your dash returns and the puppets bow. Thirteen bones, six hearts, and someone is still pulling strings.",
  "phases": [
    "strings taut",
    "lead rethreaded",
    "puppets bowing"
],
  "props": [
    "control bars",
    "marionettes",
    "string spools",
    "repair bench"
]
},
  "system": {
    "kind": "marionette-string-repair-loft",
    "interval": 9,
    "label": "🎭 Marionette String Repair Loft"
  }
};
