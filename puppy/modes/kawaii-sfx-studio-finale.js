// New era handcrafted per-mode rules file (rewrite batch 22, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "kawaii-sfx-studio-finale",
  "name": "🎀 Kawaii SFX Studio Finale",
  "desc": "Twelve synthesized sounds shipped, ribbons on the mixing desk. Golden bones, fast dash, collect 16.",
  "family": "kawaii-sfx-studio-finale",
  "params": {
    "deer": 7,
    "hearts": 7,
    "bonesToWin": 16,
    "boneCount": 5,
    "dashCd": 1.3,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.75,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0.45
  },
  "rules": {
    "objective": "Collect bones in the kawaii-sfx-studio-finale arena while 7 deer defend the meadow and the special system below keeps changing the route. Twelve synthesized sounds shipped, ribbons on the mixing desk. Golden bones, fast dash, collect 16.",
    "win": "Reach 16 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D kawaii SFX studio: mixing desk with ribbon bows, speaker stacks, waveform screens and twelve sound pads in pastel rows. 5 bones on the field, dash cooldown 1.3 seconds and deer charge telegraph 0.9 seconds, charges a third more often.",
    "special": "Twelve sounds shipped: every ten seconds the finale mix plays all twelve synthesized sounds in a row, stand on a sound pad ring for the last sparkle and your dash returns. Miss the sparkle and the herd samples your footsteps. Sixteen bones, golden ones worth three, fast dash, ribbons everywhere.",
    "phases": [
      "desk ribbons",
      "twelve sounds",
      "finale mix"
    ],
    "props": [
      "mixing desk",
      "speaker stacks",
      "waveform screens",
      "sound pads"
    ]
  },
  "system": {
    "kind": "kawaii-sfx-studio-finale",
    "interval": 10,
    "label": "🎀 Kawaii SFX Studio Finale"
  }
};
