// New era handcrafted per-mode rules file, hourly batch 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011106-snake-vine-swing-canopy",
  "label": "🌿 Snake Vine Swing Canopy",
  "family": "vine",
  "desc": "Grab a vine anchor, swing the arc, release over the canopy ring.",
  "tempo": 1.1,
  "rules": {
    "objective": "Rainforest canopy over the map: three vine anchors hang from branch beams, each with a swing arc painted by hanging leaves, and a canopy ring waits across a chasm strip. Touch an anchor to grab the vine, keep moving to build the swing, and cross the chasm strip while the swing is at full arc to land the crossing. Walking the chasm floor pays nothing, the jungle insists on style. Reach 11 points before the 85 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 11 points. The fastest line plays the vine layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D vine map geometry in the three.js scene, 4 obstacles, tick 86 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.1, clock 85 s.",
    "special": "Momentum is the mechanic: a lazy grab and a slow crawl never reach full arc, the swing meter is your own speed through the anchor zone. Release timing is just where your head is when the arc peaks, and the tail dragging through the chasm still counts as a body, not a bridge.",
    "study": "New mechanic, no variant and no reskin, hourly new era batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011106-snake-vine-swing-canopy",
    "🌿 Snake Vine Swing Canopy",
    "Grab a vine anchor, swing the arc, release over the canopy ring.",
    86,
    4,
    8,
    1,
    1,
    0,
    85,
    11,
    0
  ]
};
