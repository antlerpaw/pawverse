// New era handcrafted per-mode rules file (rewrite batch 22, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "fire-station-night-watch",
  "name": "🚒 Fire Station Night Watch",
  "desc": "Keep watch by the engine bay while the herd sleeps in the hose tower. Night, 6 deer, collect 13, quick dash.",
  "family": "fire-station-night-watch",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1.07,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 1.0,
    "invuln": 2.2,
    "night": true,
    "goldenValue": 3,
    "goldenChance": 0
  },
  "rules": {
    "objective": "Collect bones in the fire-station-night-watch arena while 6 deer defend the meadow and the special system below keeps changing the route. Keep watch by the engine bay while the herd sleeps in the hose tower. Night, 6 deer, collect 13, quick dash.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D fire station at night: engine bay doors with the appliance inside, hose tower, watch room lamp and yard lines. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 1.0 seconds, player a touch faster on watch.",
    "special": "Night watch: every ten seconds the watch bell checks the hour, stand in a yard ring by the engine bay and your dash returns as the crew nods back to sleep. Let the bell ring unanswered and the herd wakes in the hose tower. Thirteen bones, quick dash, longer telegraph to read the charge.",
    "phases": [
      "bay doors",
      "watch bell",
      "hose tower"
    ],
    "props": [
      "engine bay",
      "appliance",
      "hose tower",
      "watch lamp"
    ]
  },
  "system": {
    "kind": "fire-station-night-watch",
    "interval": 10,
    "label": "🚒 Fire Station Night Watch"
  }
};
