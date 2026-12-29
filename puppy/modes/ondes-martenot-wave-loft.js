// New era handcrafted per-mode rules file (swarm batch 57, 2026-12-29).
// One long separate file per Puppygirl mode, almost a separate game.
// No old-style pack entry, no parametric clone: this file owns the name,
// description, balance, rules and the special system the engine runs.
// The map is true 3D geometry in the three.js scene, puppygirl is the
// hero object, deer, bones, hearts and dash stay live underneath.
export default {
  "id": "ondes-martenot-wave-loft",
  "name": "🎛️ Ondes Martenot Wave Loft",
  "desc": "A ring on a wire slides the pitch and the herd leans into every glissando. Collect 18 bones while 8 deer charge past the loudspeaker gongs.",
  "family": "ondes-martenot-wave-loft",
  "params": {
    "deer": 8,
    "hearts": 8,
    "bonesToWin": 18,
    "boneCount": 8,
    "dashCd": 1.06,
    "playerSpeed": 1.06,
    "deerSpeed": 0.98,
    "chargeEvery": 0.88,
    "chargeSpeed": 1.02,
    "telegraph": 0.92,
    "invuln": 2.1,
    "night": true
  },
  "rules": {
    "objective": "Collect 18 bones in the ondes martenot wave loft while 8 deer defend the meadow and the special system below keeps changing the route. A ring on a wire slides the pitch and the herd leans into every glissando. Collect 18 bones while 8 deer charge past the loudspeaker gongs.",
    "win": "Collect all 18 bones before the herd takes your 8 hearts. The special system buys breaths, not endings, so spend its window on the far bones.",
    "lose": "Lose all 8 hearts to deer contact and charges. Dash through a telegraphed charge, never away from it, and use the special window instead of tanking a hit.",
    "controls": "WASD or arrow keys move, Shift or Space dashes, touch uses the joystick and dash button. P pauses and R restarts. The special system reacts to position, dash timing and bone pickups.",
    "scoring": "Normal bones score one, golden bones score their mode value. The HUD counts bones, hearts and dash cooldown at all times.",
    "arena": "True 3D ondes martenot wave loft: keyboard with ring wire drawer, gong loudspeaker frame, palm diffuseur strings. 8 bones on the field, dash cooldown 1.06 seconds and deer charge telegraph 0.92 seconds.",
    "special": "Ring glissando: every nine seconds the ring wire snags and the pitch sticks screaming, stand in a diffuseur ring to slide the ring free and let the note fall home, your dash returns and the herd settles to listen.",
    "phases": [
      "ring glissando",
      "ring glissando",
      "herd calmed"
    ],
    "props": [
      "keyboard with ring wire drawer",
      "gong loudspeaker frame",
      "palm diffuseur strings"
    ]
  },
  "system": {
    "kind": "ondes-martenot-wave-loft",
    "interval": 9,
    "label": "🎛️ Ondes Martenot Wave Loft"
  }
};
