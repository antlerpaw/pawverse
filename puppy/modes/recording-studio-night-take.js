// New era handcrafted per-mode rules file (rewrite batch 16, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "recording-studio-night-take",
  "name": "🎙️ Recording Studio Night Take",
  "desc": "One more take, the herd is the backing band. Fast dash, fast charges, collect 13.",
  "family": "recording-studio-night-take",
  "params": {
    "deer": 7,
    "hearts": 6,
    "bonesToWin": 13,
    "boneCount": 5,
    "dashCd": 1.2,
    "playerSpeed": 1.1,
    "deerSpeed": 1,
    "chargeEvery": 0.72,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the recording-studio-night-take arena while 7 deer defend the meadow and the special system below keeps changing the route. One more take, the herd is the backing band. Fast dash, fast charges, collect 13.",
    "win": "Reach 13 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D recording-studio-night-take map geometry stands in the three.js meadow: mixing desk with fader rows and meters, vocal booth with round window and microphone, tape reels and acoustic panel wall, red on-air rings on the studio floor. 5 bones on the field, dash cooldown 1.2 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Seven deer are the backing band and they charge on the offbeat, fast and often. Thirteen bones, a quick dash and one rule from the producer: never stop the take. Every eight seconds the red light flips to playback, dash through an on-air ring on that cue and the engineer punches in your dash back with a breath of invulnerability. Stand in the booth admiring the tape reels and the band plays you.",
    "phases": [
      "count-in: grab bones between charges",
      "playback: dash an on-air ring on cue",
      "punch-in: spend invulnerability on the desk side"
    ],
    "props": [
      "mixing desk with fader rows and meters",
      "vocal booth with round window and microphone",
      "tape reels and acoustic panel wall",
      "red on-air rings on the studio floor"
    ]
  },
  "system": {
    "kind": "recording-studio-night-take",
    "interval": 8,
    "label": "🎙️ Recording Studio Night Take"
  }
};
