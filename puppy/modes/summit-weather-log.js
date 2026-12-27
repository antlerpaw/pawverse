// New era handcrafted per-mode rules file (rewrite batch 21, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "summit-weather-log",
  "name": "🌡️ Summit Weather Log",
  "desc": "Read the anemometer, log the snowfall, dodge the committee of deer. Night, golden bones, collect 12.",
  "family": "summit-weather-log",
  "params": {
    "deer": 6,
    "hearts": 7,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.5,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 0.9,
    "invuln": 2.2,
    "night": true,
    "goldenChance": 0.35,
    "goldenValue": 3
  },
  "rules": {
    "objective": "Collect bones in the summit-weather-log arena while 6 deer defend the meadow and the special system below keeps changing the route. Read the anemometer, log the snowfall, dodge the committee of deer. Night, golden bones, collect 12.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 7 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D summit weather station at night: anemometer mast with spinning cups, snow board, Stevenson screen on stilts and a lamplit log desk. 5 bones on the field, dash cooldown 1.5 seconds and deer charge telegraph 0.9 seconds.",
    "special": "The log is hourly and the committee of deer audits every entry: read the anemometer, measure the snow board, then write it down before the next gust rewrites the numbers. Every ten seconds the station bell marks the observation hour: stand in a lamplit ring and your dash returns with the entry stamped. Guess a reading from the warm hut and the committee knows. Twelve bones, golden in the lamplight, night wind rising.",
    "phases": ["anemometer reading", "snow board measure", "log entry stamped"],
    "props": ["anemometer mast", "snow board", "Stevenson screen", "lamplit log desk"]
  },
  "system": {
    "kind": "summit-weather-log",
    "interval": 10,
    "label": "🌡️ Summit Weather Log"
  }
};
