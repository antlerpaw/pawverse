// New era handcrafted per-mode rules file (rewrite batch 33, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "shell-museum-archive",
  "name": "🐚 Shell Museum Archive",
  "desc": "The herd has claimed the shell museum archive and the display cases are now deer thrones. Every shell in the archive still holds a small, private ocean. Collect 17 bones while 6 deer charge past the curator.",
  "family": "shell-museum-archive",
  "params": {
    "deer": 6,
    "hearts": 8,
    "bonesToWin": 17,
    "boneCount": 7,
    "dashCd": 1.45,
    "playerSpeed": 1.09,
    "deerSpeed": 1.04,
    "chargeEvery": 0.94,
    "chargeSpeed": 1.09,
    "telegraph": 0.91,
    "invuln": 2.1
  },
  "rules": {
    "objective": "Collect 17 bones in the shell-museum-archive arena while 6 deer defend the meadow and the special system below keeps changing the route. The herd has claimed the shell museum archive and the display cases are now deer thrones. Every shell in the archive still holds a small, private ocean. Collect 17 bones while 6 deer charge past the curator.",
    "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D shell museum archive: glass display cases, labelled shell trays, the curator desk and tall specimen shelves. 7 bones on the field, dash cooldown 1.45 seconds and deer charge telegraph 0.91 seconds.",
    "special": "Drawer audit: every eight seconds a specimen drawer sighs open on its runners, stand in a case ring to log the shell and your dash returns. Seventeen bones, eight hearts, and every shell holding its private ocean.",
    "phases": [
      "drawer sighing",
      "shell logged",
      "archive quiet"
    ],
    "props": [
      "display cases",
      "shell trays",
      "curator desk",
      "specimen shelves"
    ]
  },
  "system": {
    "kind": "shell-museum-archive",
    "interval": 8,
    "label": "🐚 Shell Museum Archive"
  }
};
