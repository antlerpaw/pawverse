// New era handcrafted per-mode rules file (rewrite batch 40, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "lantern-festival-workshop",
  "name": "🏮 Lantern Festival Workshop",
  "desc": "Every lantern in the lantern festival workshop now has a deer silhouette glowing inside it. Collect 12 bones while 5 deer charge past the bamboo rib bundle.",
  "family": "lantern-festival-workshop",
  "params": {
    "deer": 5,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 0.99,
    "deerSpeed": 0.91,
    "chargeEvery": 0.93,
    "chargeSpeed": 0.97,
    "telegraph": 0.95,
    "invuln": 2.1,
    "goldenChance": 0.3,
    "goldenValue": 2
  },
  "rules": {
    "objective": "Collect 12 bones in the lantern-festival-workshop arena while 5 deer defend the meadow and the special system below keeps changing the route. Every lantern in the lantern festival workshop now has a deer silhouette glowing inside it. Collect 12 bones while 5 deer charge past the bamboo rib bundle.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D lantern festival workshop glowing at dusk: bamboo frames half skinned in red paper, a rack of finished lanterns with deer silhouettes, paste pots and brushes on the bench and the bamboo rib bundle tied by the door. 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.95 seconds.",
    "special": "Lantern lighting: every eight seconds the workshop keeper deer lights another row and the glow throws long deer shadows across the floor, stand in a lantern ring to hang your lantern on the festival line, the row steadies, your dash returns and the herd admires its own silhouettes instead of charging. Twelve bones, six hearts, golden bones worth two, and every lit row makes the next shadow easier to read.",
    "phases": [
      "row lighting",
      "lantern hung",
      "workshop glowing"
    ],
    "props": [
      "bamboo rib bundle",
      "paper lanterns",
      "paste pots",
      "festival line"
    ]
  },
  "system": {
    "kind": "lantern-festival-workshop",
    "interval": 8,
    "label": "🏮 Lantern Festival Workshop"
  }
};
