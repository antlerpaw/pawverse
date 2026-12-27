// New era handcrafted per-mode rules file (rewrite batch 13, 2026-12-27).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// Balance is the old mode's balance, unchanged: rewriting is not retuning.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "weather-station-anemometer",
  "name": "🌡️ Weather Station Anemometer",
  "desc": "Read the wind before the front arrives. Fog, long telegraphs, golden bones, collect 12.",
  "family": "weather-station-anemometer",
  "params": {
    "deer": 6,
    "hearts": 6,
    "bonesToWin": 12,
    "boneCount": 5,
    "dashCd": 1.6,
    "playerSpeed": 1,
    "deerSpeed": 1,
    "chargeEvery": 1,
    "chargeSpeed": 1,
    "telegraph": 1.3,
    "invuln": 2.2,
    "goldenChance": 0.3,
    "goldenValue": 3,
    "fog": [
      14213866,
      6,
      34
    ]
  },
  "rules": {
    "objective": "Collect bones in the weather-station-anemometer arena while 6 deer defend the meadow and the special system below keeps changing the route. Read the wind before the front arrives. Fog, long telegraphs, golden bones, collect 12.",
    "win": "Reach 12 bones before hearts run out. The special system can refresh dash, calm deer or open a safe route, so the fastest line plays the system, not only the herd.",
    "lose": "Lose all 6 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D weather-station-anemometer map geometry stands in the three.js meadow, with 5 bones on the field, dash cooldown 1.6 seconds and deer charge telegraph 1.3 seconds.",
    "special": "The anemometer mast spins above the station hut and wind rings mark where the gusts land. Read the wind before the front arrives: be in a wind ring when the reading bell sounds and the meteorologist returns your dash with the forecast. Fog hides the herd, telegraphs are long, golden bones glint like instrument lights, and twelve bones close the observation round."
  },
  "system": {
    "kind": "weather-station-anemometer",
    "interval": 8,
    "label": "🌡️ Weather Station Anemometer"
  }
};
