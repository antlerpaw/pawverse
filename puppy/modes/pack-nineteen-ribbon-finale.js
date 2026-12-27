// New era handcrafted per-mode rules file (rewrite batch 13, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "pack-nineteen-ribbon-finale",
  "name": "🎀 Pack Nineteen Ribbon Finale",
  "desc": "Ribbons on the plane, the crane and the ice cream scoop. Golden bones, fast dash, collect 16.",
  "family": "pack-nineteen-ribbon-finale",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.75,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenChance": 0.45,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the pack-nineteen-ribbon-finale arena while 7 deer defend the meadow and the special system below keeps changing the route. Ribbons on the plane, the crane and the ice cream scoop. Golden bones, fast dash, collect 16.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D pack-nineteen-ribbon-finale map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Ribbons on the plane, the crane and the ice cream scoop, the whole pack dressed for the finale. Golden bones everywhere, fast dash, sixteen to collect to close pack nineteen. Be in a ribbon ring when the finale bell sounds and the pack returns your dash with applause. The herd has ribbons too, nobody asked them, they look great."
  },
  "system": {
    "kind": "pack-nineteen-ribbon-finale",
    "interval": 8,
    "label": "🎀 Pack Nineteen Ribbon Finale"
  }
};
