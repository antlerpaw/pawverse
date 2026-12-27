// New era handcrafted per-mode rules file, night swarm 2026-12-27.
// Design rule: no thirty variants of one family, only new mechanics.
// One long separate file per mode, almost a separate game, true 3D
// map, snake is the hero object. Hand drawn procedural props only.
export default {
  "id": "hc-011176-snake-echo-moth-ping",
  "label": "🦇 Snake Echo Moth Ping",
  "family": "echomoth",
  "desc": "Ping the dark, memorise where the moth flashes, and intercept it from memory.",
  "tempo": 1.08,
  "rules": {
    "objective": "The arena is dark and a moth sits somewhere invisible. Touch the PING pad and a ring of sound expands across the 3D floor. The moth flashes bright for a blink at the exact moment the ring reaches it, then the dark closes again and a fading afterglow marks the spot for a few seconds. Steer to the remembered spot and touch the moth before the afterglow dies. Ping again and the moth startles to a new perch, so every extra ping trades information for a moved target. Catch two moths from memory. Reach 12 points before the 100 second clock runs out, apples and layer bonuses together.",
    "win": "Reach 12 points. The fastest line plays the echomoth layer, not only the apples, and clean layer plays bank bonus points.",
    "lose": "Hit a wall, your own tail or a hazard and the run ends as always. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the tool, your body is the trail, the rope and the risk.",
    "scoring": "Apples are worth 1 point and add 1 segment. Clean plays in the special layer bank 2 to 3 bonus points, combo and golden systems apply as flagged.",
    "arena": "True 3D echomoth map geometry in the three.js scene, 5 obstacles, tick 97 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.08, clock 100 s.",
    "special": "Active sensing with a memory deadline: information arrives as a brief flash at a ring-crossing moment, then decays, and re-measuring moves the target.",
    "study": "New mechanic, no variant and no reskin, night swarm batch 2026-12-27. One long separate file per mode, almost a separate game, true 3D map, snake is the hero object. Original code, names and procedural props only, zero AI graphics. pex i senis, jak kaze ustawa orgii #183."
  },
  "tuple": [
    "hc-011176-snake-echo-moth-ping",
    "🦇 Snake Echo Moth Ping",
    "Ping the dark, memorise where the moth flashes, and intercept it from memory.",
    97,
    5,
    2,
    1,
    1,
    0,
    100,
    12,
    0
  ]
};
