// New era handcrafted per-mode rules file (rewrite batch 29, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "automaton-repair-workshop",
  "name": "⚙️ Automaton Repair Workshop",
  "desc": "Clockwork dancers wait in a row for new springs and polished cams. Collect 13 bones with left and right controls inverted while 6 deer weave through the benches.",
  "family": "automaton-repair-workshop",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 0.95,
    "deerSpeed": 0.95,
    "chargeEvery": 1.0,
    "chargeSpeed": 1.0,
    "telegraph": 1.0,
    "invuln": 2.4,
    "goldenValue": 3,
    "goldenChance": 0,
    "mirror": true
  },
  "rules": {
    "objective": "Collect 13 bones in the automaton-repair-workshop arena while 6 deer defend the meadow and the special system below keeps changing the route. Clockwork dancers wait in a row for new springs and polished cams. Collect 13 bones with left and right controls inverted while 6 deer weave through the benches.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D automaton workshop: a row of clockwork dancers, spring benches, cam lathes and a mainspring cabinet. 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 1 seconds, mirrored controls.",
    "special": "Wind the dancer: every ten seconds a repaired automaton takes three stiff steps and its music box tinkles, stand in a bench ring to log the cam and your dash returns. Thirteen bones with left and right inverted.",
    "phases": [
      "music box tinkling",
      "dancer stepping",
      "cam logged"
    ],
    "props": [
      "clockwork dancers",
      "spring benches",
      "cam lathes",
      "mainspring cabinet"
    ]
  },
  "system": {
    "kind": "automaton-repair-workshop",
    "interval": 10,
    "label": "⚙️ Automaton Repair Workshop"
  }
};
