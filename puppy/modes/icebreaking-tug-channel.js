// New era handcrafted per-mode rules file (rewrite batch 21, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "icebreaking-tug-channel",
  "name": "🚢 Icebreaking Tug Channel",
  "desc": "Break the canal ice ahead of the barge while a deer races the towpath. Bones everywhere, collect 15.",
  "family": "icebreaking-tug-channel",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 15,
    "boneCount": 7,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 0.8,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0
  },
  "rules": {
    "objective": "Collect bones in the icebreaking-tug-channel arena while 6 deer defend the meadow and the special system below keeps changing the route. Break the canal ice ahead of the barge while a deer races the towpath. Bones everywhere, collect 15.",
    "win": "Reach 15 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D frozen canal: the tug with its ice knife bow, broken floes in the channel, the barge waiting behind and a towpath along the bank. 7 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The tug breaks ice by riding up onto it and letting weight do the work, never by ramming flat: climb, crack, back off, climb again, and the channel stays wide enough for the barge. Every ten seconds the tug horn sounds for the next crack: stand in a floe ring and your dash returns as the sheet splits. Race the towpath deer and the channel narrows behind you. Fifteen bones, bones everywhere on the ice.",
    "phases": ["ride up on the ice", "crack and back off", "barge follows through"],
    "props": ["icebreaking tug", "broken floes", "waiting barge", "towpath bank"]
  },
  "system": {
    "kind": "icebreaking-tug-channel",
    "interval": 10,
    "label": "🚢 Icebreaking Tug Channel"
  }
};
