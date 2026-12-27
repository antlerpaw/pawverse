// New era handcrafted per-mode rules file, swarm batch 33 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011323-snake-aeolian-harp-wind-song",
  "label": "🎐 Snake Aeolian Harp Wind Song",
  "family": "aeolianharp",
  "desc": "Frame the harp, tension the strings, let the wind sing twice, listen it home.",
  "tempo": 0.98,
  "rules": {
    "objective": "The wind harp waits on the ridge and the snake head is the harp maker. Frame it first, tension the strings, then let the wind sing: every gust slackens a string, so re-tension between songs. A fourth turn of the peg snaps the string and the frame stands bare.",
    "win": "Reach 15 points. The fastest line plays the special layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D aeolianharp map geometry in the three.js scene, 5 obstacles, tick 98 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98, clock 120 s.",
    "special": "AEOLIAN: FRAME builds the harp. STRING adds tension, a fourth turn snaps it. WIND sings only at tension two or more and slackens one string per gust. LISTEN banks the song after two gusts.",
    "study": "New mechanic, no variant and no reskin, swarm batch 33 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics."
  },
  "phases": [
    {
      "step": 1,
      "name": "Harp framed",
      "hint": "Harp framed - head on the pad, body clear of the tail."
    },
    {
      "step": 2,
      "name": "Strings tensioned",
      "hint": "Strings tensioned - head on the pad, body clear of the tail."
    },
    {
      "step": 3,
      "name": "Wind sang twice",
      "hint": "Wind sang twice - head on the pad, body clear of the tail."
    },
    {
      "step": 4,
      "name": "Song heard home",
      "hint": "Song heard home - head on the pad, body clear of the tail."
    }
  ],
  "layer": {
    "family": "aeolianharp",
    "rounds": 2,
    "award": 3,
    "pads": "labelled rings in the 3D scene",
    "fail": "wrong pad or wrong moment reports why, never a silent lock"
  },
  "tuple": [
    "hc-011323-snake-aeolian-harp-wind-song",
    "🎐 Snake Aeolian Harp Wind Song",
    "Frame the harp, tension the strings, let the wind sing twice, listen it home.",
    98,
    5,
    0,
    1,
    1,
    0,
    120,
    15,
    0
  ]
};
