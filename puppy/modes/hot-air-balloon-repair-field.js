// New era handcrafted per-mode rules file (rewrite batch 42, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "hot-air-balloon-repair-field",
  "name": "🎈 Hot Air Balloon Repair Field",
  "desc": "A half patched balloon shades the hot air balloon repair field herd like a striped tent. Collect 16 bones while 8 deer charge past the envelope patch kit.",
  "family": "hot-air-balloon-repair-field",
  "params": {
      "deer": 8,
      "hearts": 8,
      "bonesToWin": 16,
      "boneCount": 7,
      "dashCd": 1.15,
      "playerSpeed": 1.05,
      "deerSpeed": 0.97,
      "chargeEvery": 0.85,
      "chargeSpeed": 1.02,
      "telegraph": 0.9,
      "invuln": 2
  },
  "rules": {
    "objective": "Collect 16 bones in the hot-air-balloon-repair-field arena while 8 deer defend the meadow and the special system below keeps changing the route. A half patched balloon shades the hot air balloon repair field herd like a striped tent. Collect 16 bones while 8 deer charge past the envelope patch kit.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D hot air balloon repair field: A half patched striped envelope draped over the repair field, a wicker basket on its side, a burner frame and spools of ripstop and thread. 7 bones on the field, dash cooldown 1.15 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Envelope inflation gust: every nine seconds the burner roars a test blast and the patched envelope bellies up, dragging its shadow and the herd charge with it, stand in a basket ring to clip the crown line, the envelope settles, your dash returns and the herd lands in the basket in a heap. Sixteen bones, eight hearts, and nobody has checked the patch glue.",
    "phases": ["burner test", "crown line clipped", "envelope settled"],
    "props": ["striped envelope", "wicker basket", "burner frame", "ripstop spools"]
  },
  "system": {
    "kind": "hot-air-balloon-repair-field",
    "interval": 9,
    "label": "🎈 Hot Air Balloon Repair Field"
  }
};
