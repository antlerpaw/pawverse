// New era handcrafted per-mode rules file (rewrite batch 30, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "coral-reef-nursery",
  "name": "🪸 Coral Reef Nursery",
  "desc": "Divers tend coral fragments on underwater frames while reef fish supervise. Collect 16 bones through the blue haze before they expire after 12 seconds.",
  "family": "coral-reef-nursery",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 7,
    "dashCd": 1.2,
    "playerSpeed": 1,
    "deerSpeed": 0.9,
    "chargeEvery": 0.95,
    "chargeSpeed": 0.95,
    "telegraph": 0.95,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "boneLifetime": 12,
    "fog": [8370377, 6, 34]
  },
  "rules": {
    "objective": "Collect 16 bones in the coral-reef-nursery arena while 7 deer defend the meadow and the special system below keeps changing the route. Divers tend coral fragments on underwater frames while reef fish supervise. Collect 16 bones through the blue haze before they expire after 12 seconds.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D coral nursery: PVC fragment frames in blue haze, staghorn branches wired in rows and a dive boat shadow overhead. 7 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.95 seconds, bones expiring after 12 seconds in the fog.",
    "special": "Check the fragments: every ten seconds a diver fin-kicks past and the frames sway, stand in a frame ring to log the growth and your dash returns. Sixteen bones, seven hearts, and every bone gone after twelve seconds in the blue.",
    "phases": [
      "frames swaying",
      "fish supervising",
      "growth logged"
],
    "props": [
      "fragment frames",
      "staghorn branches",
      "dive boat shadow",
      "marker buoys"
]
  },
  "system": {
    "kind": "coral-reef-nursery",
    "interval": 10,
    "label": "🪸 Coral Reef Nursery"
  }
};
