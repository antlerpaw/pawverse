// New era handcrafted per-mode rules file (rewrite batch 27, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "theatre-costume-store",
  "name": "🎭 Theatre Costume Store",
  "desc": "Capes, crowns and false beards spill from the rails backstage. Collect 13 bones while the intern teleports a bone every 9 seconds and 6 deer charge through the wardrobe.",
  "family": "theatre-costume-store",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.9,
    "chargeSpeed": 1.05,
    "telegraph": 0.85,
    "invuln": 2,
    "goldenValue": 3,
    "goldenChance": 0,
    "internEvery": 9
  },
  "rules": {
    "objective": "Collect bones in the theatre-costume-store arena while 6 deer defend the meadow and the special system below keeps changing the route. Capes, crowns and false beards spill from the rails backstage. Collect 13 bones while the intern teleports a bone every 9 seconds and 6 deer charge through the wardrobe.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D theatre costume store: rails of capes and gowns, crown shelves, false beard boxes and a backstage mirror. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.85 seconds, intern moves a bone every 9 seconds.",
    "special": "Hang the capes: every ten seconds a rail squeaks and a crown rolls, stand in a rail ring to hang the costume and your dash returns. The intern teleports a bone every nine seconds, thirteen to collect.",
    "phases": [
      "rail squeaking",
      "crown rolling",
      "costume hung"
    ],
    "props": [
      "costume rails",
      "crown shelves",
      "beard boxes",
      "backstage mirror"
    ]
  },
  "system": {
    "kind": "theatre-costume-store",
    "interval": 10,
    "label": "🎭 Theatre Costume Store"
  }
};
