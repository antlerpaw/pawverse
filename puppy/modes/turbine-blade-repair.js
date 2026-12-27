// New era handcrafted per-mode rules file (rewrite batch 30, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "turbine-blade-repair",
  "name": "🌀 Turbine Blade Repair",
  "desc": "Rope technicians hang beside the huge blade with resin pots and sanders. Collect 17 bones before they expire after 14 seconds while the intern teleports a bone every 7 seconds.",
  "family": "turbine-blade-repair",
  "params": {
    "deer": 8,
    "hearts": 7,
    "bonesToWin": 17,
    "boneCount": 7,
    "dashCd": 1.2,
    "playerSpeed": 1.1,
    "deerSpeed": 1,
    "chargeEvery": 0.8,
    "chargeSpeed": 1.05,
    "telegraph": 0.8,
    "invuln": 2,
    "goldenValue": 3,
    "goldenChance": 0,
    "boneLifetime": 14,
    "internEvery": 7
  },
  "rules": {
    "objective": "Collect 17 bones in the turbine-blade-repair arena while 8 deer defend the meadow and the special system below keeps changing the route. Rope technicians hang beside the huge blade with resin pots and sanders. Collect 17 bones before they expire after 14 seconds while the intern teleports a bone every 7 seconds.",
    "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D turbine blade: the huge white blade angled over the meadow, rope lines and resin pots, sander dust drifting off the repair patch. 7 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.8 seconds, bones expiring after 14 seconds and the intern moving one every 7.",
    "special": "Cure the patch: every ten seconds the resin tack timer dings and the ropes creak, stand in a rope ring to sign off the repair and your dash returns. Seventeen bones, seven hearts, expiring bones and the intern teleporting one every seven seconds.",
    "phases": [
      "resin curing",
      "ropes creaking",
      "patch signed off"
],
    "props": [
      "turbine blade",
      "rope lines",
      "resin pots",
      "repair patch"
]
  },
  "system": {
    "kind": "turbine-blade-repair",
    "interval": 10,
    "label": "🌀 Turbine Blade Repair"
  }
};
