// New era handcrafted per-mode rules file (rewrite batch 13, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "harbour-crane-swing",
  "name": "🏗️ Harbour Crane Swing",
  "desc": "Swing the crate over the quay without clipping a mast. Charge speed up, collect 13.",
  "family": "harbour-crane-swing",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.4,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1.25,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the harbour-crane-swing arena while 6 deer defend the meadow and the special system below keeps changing the route. Swing the crate over the quay without clipping a mast. Charge speed up, collect 13.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D harbour-crane-swing map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.4 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The harbour crane swings its crate over the quay on a long cable and the load rings mark the safe arc. Swing the crate over the quay without clipping a mast: be in a load ring when the crane bell sounds and the stevedore returns your dash. Charges come faster here, thirteen bones to clear the manifest, and the herd works the docks like it owns them."
  },
  "system": {
    "kind": "harbour-crane-swing",
    "interval": 8,
    "label": "🏗️ Harbour Crane Swing"
  }
};
