// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011192-snake-subway-headway-dispatch",
  "label": "🚇 Snake Subway Headway Dispatch",
  "family": "headway",
  "desc": "Hold fast trains at pads to even the gaps, bunched trains waste the whole line.",
  "tempo": 1.04,
  "rules": {
    "objective": "Three trains circle a 3D loop line at different natural speeds, so left alone the fast train catches the slow one and they bunch into a useless convoy with a huge empty gap behind. Stand on a train's HOLD pad to brake that train and reopen the spacing; releasing too early lets it surge back into the train ahead, holding too long opens a gap the next train fills from behind. The readout gives all three gaps in seconds. Keep every gap inside the even band long enough to bank a dispatch, twice, while the speeds keep drifting apart. Reach 12 points before the 115 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D headway map geometry in the three.js scene, 4 obstacles, tick 96 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04, clock 115 s.",
    "special": "Headway regulation: the controlled variable is the spacing between moving vehicles, not any single train, and braking one train changes two gaps at once.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011192-snake-subway-headway-dispatch",
    "🚇 Snake Subway Headway Dispatch",
    "Hold fast trains at pads to even the gaps, bunched trains waste the whole line.",
    96,
    4,
    2,
    1,
    1,
    0,
    115,
    12,
    0
  ]
};
