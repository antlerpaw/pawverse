// New era handcrafted per-mode rules file (rewrite batch 18, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "hazel-coppice-winter",
  "name": "🌰 Hazel Coppice Winter",
  "desc": "Cut hazel rods in the quiet winter wood. Night, extra hearts, collect 11 under bare branches.",
  "family": "hazel-coppice-winter",
  "params": {
    "deer": 5,
    "hearts": 8,
    "bonesToWin": 11,
    "boneCount": 5,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.25,
    "night": true
  },
  "rules": {
    "objective": "Collect bones in the hazel-coppice-winter arena while 5 deer defend the meadow and the special system below keeps changing the route. Cut hazel rods in the quiet winter wood. Night, extra hearts, collect 11 under bare branches.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D winter coppice with cut hazel stools, bundled rods, bare branch arches and snow paths stands in the three.js meadow. 5 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Coppicing cuts every rod from a stool and the stool answers with straight new growth next spring. Every ten seconds the coppicer calls the stool check: stand in a stool ring under the bare branches and your dash returns while the herd loses you in the dark wood. Cut the golden rods slowly in the open and five deer charge between the stools. Eleven bones, eight hearts, night over the winter wood.",
    "phases": [
      "cut: rods from the stools",
      "stool check: ring under branches",
      "bundle: cross the dark wood"
    ],
    "props": [
      "cut hazel stools with rod bundles",
      "bare winter branch arches",
      "snow paths between stools",
      "stool rings in the dark"
    ]
  },
  "system": {
    "kind": "hazel-coppice-winter",
    "interval": 10,
    "label": "🌰 Hazel Coppice Winter"
  }
};
