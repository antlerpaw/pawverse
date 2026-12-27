// New era handcrafted per-mode rules file (rewrite batch 12, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "pack-seventeen-ribbon-finale",
  "name": "🎀 Pack Seventeen Ribbon Finale",
  "desc": "Ribbons on every lever and bow. Golden bones, fast dash, collect 16 to close pack seventeen.",
  "family": "pack-seventeen-ribbon-finale",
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
    "objective": "Collect bones in the pack-seventeen-ribbon-finale arena while 7 deer defend the meadow and the special system below keeps changing the route. Ribbons on every lever and bow. Golden bones, fast dash, collect 16 to close pack seventeen.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D pack-seventeen-ribbon-finale map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Ribbons on every lever and bow, the pack seventeen finale, and the herd has dressed for the occasion. The great ribbon arch stands north, ribbon rings mark the parade line, and golden bones fall like confetti that pays. Be in a ribbon ring when the finale bell sounds and the whole pack returns your dash in chorus. Sixteen bones to close the pack, fast dash, fast charges, and a bow at the end whether the deer applaud or not."
  },
  "system": {
    "kind": "pack-seventeen-ribbon-finale",
    "interval": 9,
    "label": "🎀 Pack Seventeen Ribbon Finale"
  }
};
