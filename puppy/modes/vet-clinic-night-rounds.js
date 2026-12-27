// New era handcrafted per-mode rules file (rewrite batch 13, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "vet-clinic-night-rounds",
  "name": "🩺 Vet Clinic Night Rounds",
  "desc": "Quiet rounds past sleeping patients. Night, slow deer, extra hearts, collect 11.",
  "family": "vet-clinic-night-rounds",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 11,
    "boneCount": 5,
    "dashCd": 1.7,
    "playerSpeed": 1,
    "deerSpeed": 0.82,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.25,
    "goldenValue": 3,
    "night": true
  },
  "rules": {
    "objective": "Collect bones in the vet-clinic-night-rounds arena while 5 deer defend the meadow and the special system below keeps changing the route. Quiet rounds past sleeping patients. Night, slow deer, extra hearts, collect 11.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D vet-clinic-night-rounds map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.7 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The clinic is dark and the patients sleep in a row of warm cages. Quiet rounds past sleeping patients: slow deer, extra hearts, golden bones by lamplight, eleven to collect. Be at a cage ring when the rounds bell sounds and the night vet returns your dash. Soft paws only, somebody is dreaming about chasing you and winning."
  },
  "system": {
    "kind": "vet-clinic-night-rounds",
    "interval": 8,
    "label": "🩺 Vet Clinic Night Rounds"
  }
};
