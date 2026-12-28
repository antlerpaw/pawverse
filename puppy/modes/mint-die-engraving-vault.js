// New era handcrafted per-mode rules file (rewrite batch 52, 2026-12-28).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "mint-die-engraving-vault",
  "name": "🪙 Mint Die Engraving Vault",
  "desc": "Proof strikes in the mint die vault shine brighter than any antler in the herd. Collect 17 bones while 8 deer charge past the die steel blank.",
  "family": "mint-die-engraving-vault",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 17,
    "boneCount": 8,
    "dashCd": 1.12,
    "playerSpeed": 1.04,
    "deerSpeed": 0.96,
    "chargeEvery": 0.86,
    "chargeSpeed": 1.02,
    "telegraph": 0.9,
    "invuln": 2.1,
    "night": true
  },
  "rules": {
    "objective": "Collect 17 bones in the mint-die-engraving-vault arena while 8 deer defend the meadow and the special system below keeps changing the route. Proof strikes in the mint die vault shine brighter than any antler in the herd. Collect 17 bones while 8 deer charge past the die steel blank.",
    "win": "Reach 17 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D mint die engraving vault: die steel blanks, engraving gravers, proof strike trays. 8 bones on the field, dash cooldown 1.12 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Die polished: every eight seconds a mint die frosts over in the vault, stand in a polishing ring to lap the die face mirror bright so the proof strike shines, your dash returns and the herd squints.",
    "phases": [
      "die polished",
      "die polished",
      "herd calmed"
    ],
    "props": [
      "die steel blanks",
      "engraving gravers",
      "proof strike trays"
    ]
  },
  "system": {
    "kind": "mint-die-engraving-vault",
    "interval": 8,
    "label": "🪙 Mint Die Engraving Vault"
  }
};
