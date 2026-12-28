// New era handcrafted per-mode rules file (rewrite batch 46, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "banjo-head-tension-workshop",
  "name": "🪕 Banjo Head Tension Workshop",
  "desc": "Every banjo in the tension workshop is tuned to the same note, and the herd charges on the beat. Collect 12 bones while 5 deer charge past the tension hoop wrench.",
  "family": "banjo-head-tension-workshop",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.18,
    "playerSpeed": 1.00,
    "deerSpeed": 0.91,
    "chargeEvery": 0.93,
    "chargeSpeed": 0.97,
    "telegraph": 0.95,
    "invuln": 2.10,
    "goldenChance": 0.30,
    "goldenValue": 2
},
  "rules": {
  "objective": "Collect 12 bones in the banjo-head-tension-workshop arena while 5 deer defend the meadow and the special system below keeps changing the route. Every banjo in the tension workshop is tuned to the same note, and the herd charges on the beat. Collect 12 bones while 5 deer charge past the tension hoop wrench.",
  "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
  "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
  "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
  "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
  "arena": "True 3D banjo head tension workshop: banjo rims on stands, a tension hoop wrench, bracket hooks and a tuning fork bench. 5 bones on the field, dash cooldown 1.18 seconds and deer charge telegraph 0.95 seconds.",
  "special": "Same note resonance: every seven seconds every banjo head hums the herd note and the deer charge on the beat, stand in a stand ring to slacken one hoop, the hum dies, your dash returns and the workshop retunes. Twelve bones, six hearts, golden bones hum double.",
  "phases": [
    "heads humming",
    "hoop slackened",
    "note died"
],
  "props": [
    "banjo rims",
    "hoop wrench",
    "bracket hooks",
    "tuning bench"
]
},
  "system": {
    "kind": "banjo-head-tension-workshop",
    "interval": 7,
    "label": "🪕 Banjo Head Tension Workshop"
  }
};
