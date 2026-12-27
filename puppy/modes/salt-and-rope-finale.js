// New era handcrafted per-mode rules file (rewrite batch 18, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "salt-and-rope-finale",
  "name": "🎀 Salt and Rope Finale",
  "desc": "Ribbons on the salt rake, the ropewalk and the barrel hoop. Golden bones, fast dash, collect 16.",
  "family": "salt-and-rope-finale",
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
    "goldenValue": 3,
    "goldenChance": 0.45
  },
  "rules": {
    "objective": "Collect bones in the salt-and-rope-finale arena while 7 deer defend the meadow and the special system below keeps changing the route. Ribbons on the salt rake, the ropewalk and the barrel hoop. Golden bones, fast dash, collect 16.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D finale yard with ribbon arch, salt pans, ropewalk shed and barrel hoops stands in the three.js meadow. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The finale ties ribbons on the salt rake, the ropewalk and the barrel hoop, three trades that each taught the puppygirl a route. Every ten seconds the parade passes the ribbon arch: stand in a ribbon ring and your dash returns while the herd applauds instead of charging. Chase the golden bones past the salt pans slowly and seven deer charge through the bunting. Sixteen bones, golden chance high, fast dash under the ribbons.",
    "phases": [
      "salt: rake the white pans",
      "rope: run the long walk",
      "finale: ribbon rings"
    ],
    "props": [
      "ribbon arch over the yard",
      "chequered salt pans",
      "ropewalk shed with coils",
      "barrels with ribbon hoops"
    ]
  },
  "system": {
    "kind": "salt-and-rope-finale",
    "interval": 10,
    "label": "🎀 Salt and Rope Finale"
  }
};
