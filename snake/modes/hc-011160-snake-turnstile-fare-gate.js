// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011160-snake-turnstile-fare-gate",
  "label": "🚇 Snake Turnstile Fare Gate",
  "family": "turnstile",
  "desc": "Feed a token, then push the arms three quarter turns through.",
  "tempo": 1.08,
  "rules": {
    "objective": "The fare gate arms only turn after a token drops in the slot pad. Feed one token, then push through the gate pad three times, each push rotating the arms a quarter turn, until you are through. Pushing without a token just rattles the locked arms. Two passengers through and the platform is yours. Reach 12 points before the 95 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the turnstile layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D turnstile map geometry in the three.js scene, 4 obstacles, tick 97 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 95 s.",
    "special": "Token-gated ratchet: one payment unlocks exactly three quarter turns.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011160-snake-turnstile-fare-gate",
    "🚇 Snake Turnstile Fare Gate",
    "Feed a token, then push the arms three quarter turns through.",
    97,
    4,
    1,
    1,
    1,
    0,
    95,
    12,
    0
  ]
};
