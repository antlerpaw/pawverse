// New era handcrafted per-mode rules file (rewrite batch 17, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "cranberry-bog-flood",
  "name": "🔴 Cranberry Bog Flood",
  "desc": "Flood the bog and skim the floating berries. Golden bones bob everywhere, collect 16, dash fast.",
  "family": "cranberry-bog-flood",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.78,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.5
  },
  "rules": {
    "objective": "Collect bones in the cranberry-bog-flood arena while 7 deer defend the meadow and the special system below keeps changing the route. Flood the bog and skim the floating berries. Golden bones bob everywhere, collect 16, dash fast.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D flooded cranberry bog with red berry rafts, sluice gates and skimming booms stands in the three.js meadow. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Flood the bog and the berries float to the boom, golden bones bobbing with them at fifty percent. Every ten seconds the sluice keeper opens the gate: dash a channel ring as the water surges and your dash returns while the herd bogs down in the flood. Skim the open rafts slowly and seven deer charge across the shallows. Sixteen bones, fast dash, red water everywhere.",
    "phases": [
      "flood: berries rise",
      "sluice: dash the channel rings",
      "skim: cross the bogged herd"
    ],
    "props": [
      "red cranberry rafts on flood water",
      "sluice gates at the bog edge",
      "skimming booms across channels",
      "berry rings in the channels"
    ]
  },
  "system": {
    "kind": "cranberry-bog-flood",
    "interval": 10,
    "label": "🔴 Cranberry Bog Flood"
  }
};
