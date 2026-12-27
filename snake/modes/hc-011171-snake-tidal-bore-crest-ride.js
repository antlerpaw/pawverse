// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011171-snake-tidal-bore-crest-ride",
  "label": "🌊 Snake Tidal Bore Crest Ride",
  "family": "tidalbore",
  "desc": "Ride the moving crest band upriver, falling off either face ends the ride.",
  "tempo": 1.14,
  "rules": {
    "objective": "A tidal bore rolls up the river channel as a glowing crest band sweeping from south to north, then resets. Stay inside the moving band to ride it: ride time only banks while your head is on the crest. Drift ahead of the crest and you beach on the mudflat face, lag behind and the wave leaves you in slack water. Bank a full ride across two sweeps. Reach 12 points before the 90 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the tidalbore layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D tidalbore map geometry in the three.js scene, 3 obstacles, tick 91 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.14, clock 90 s.",
    "special": "Tracking a translating band: the safe zone itself moves at constant speed, so you surf a travelling window instead of holding a fixed pad.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011171-snake-tidal-bore-crest-ride",
    "🌊 Snake Tidal Bore Crest Ride",
    "Ride the moving crest band upriver, falling off either face ends the ride.",
    91,
    3,
    1,
    1,
    1,
    0,
    90,
    12,
    0
  ]
};
