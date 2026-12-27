// New era handcrafted per-mode rules file (rewrite batch 20, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "puppet-backstage-strings",
  "name": "🎭 Puppet Backstage Strings",
  "desc": "Untangle the marionette strings before the matinee. Only 4 bones on the field, collect 11, intern moves one every 8s.",
  "family": "puppet-backstage-strings",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 11,
    "boneCount": 4,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "goldenValue": 3,
    "goldenChance": 0,
    "internEvery": 8
  },
  "rules": {
    "objective": "Collect bones in the puppet-backstage-strings arena while 6 deer defend the meadow and the special system below keeps changing the route. Untangle the marionette strings before the matinee. Only 4 bones on the field, collect 11, intern moves one every 8s.",
    "win": "Reach 11 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D puppet backstage: marionettes on a rail, control bars, string tangles, prop crates and a curtain edge. 4 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 0.9 seconds.",
    "special": "Strings untangle from the control bar down: head string first, hands second, knees last, or the puppet knots itself tighter. Only four bones on the field and the intern moves one every eight seconds, helpfully. Every ten seconds the puppeteer lifts the next bar: stand in a rail ring and your dash returns while marionettes bow. Pull a knee string early and everything tangles. Eleven bones before the matinee.",
    "phases": [
      "head string first",
      "hands second",
      "knees last"
    ],
    "props": [
      "marionette rail",
      "control bars",
      "prop crates",
      "curtain edge"
    ]
  },
  "system": {
    "kind": "puppet-backstage-strings",
    "interval": 10,
    "label": "🎭 Puppet Backstage Strings"
  }
};
