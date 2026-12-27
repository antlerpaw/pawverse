// Pawverse matchmaking queue + island loading, Fortnite-style flow:
// READY -> Searching for players (queue timer, players filling) ->
// Match found -> Loading island (tips carousel, progress) -> drop in.
// Local simulation until the Pawverse API server is live; the state
// machine is pure so tests can drive it without a browser.
(function (root) {
  'use strict';
  // Lobby size per mode, like Fortnite playlists (BR 100 in Fortnite,
  // Paw Island runs 20 deer bots + party, so queue target is 20).
  var TARGETS = { br: 20, snake: 8, puppy: 8, hybrid: 8, rocket: 8,
    music: 16, brick: 16, bedwars: 16, skyblock: 12, aura: 12,
    pawlans: 12, pawlang: 8, wot: 30 };
  var TIPS = [
    'Harvest trees for wood, rocks for brick, cars for metal.',
    'Weak-point circles deal double harvest damage.',
    'Build a ramp to reach rooftops and high loot.',
    'The storm circle shrinks - check the minimap timer.',
    'Emote wheel: press B in lobby, V in Battle Royale.',
    'Music Pass songs unlock playable tracks in Paw Rhythm.',
    'Creative islands: publish your own mode from PawCreative.',
    'Zero Build gives an overshield instead of building.',
  ];
  var PHASES = ['searching', 'found', 'loading', 'done', 'cancelled'];
  // Deterministic fill curve: fast early, slows near full, like a real queue.
  function playersAt(t, target, partySize) {
    var start = Math.max(1, partySize || 1);
    if (t <= 0) return start;
    var frac = 1 - Math.exp(-t / 1400);
    return Math.min(target, start + Math.floor((target - start) * frac));
  }
  function createQueue(opts) {
    opts = opts || {};
    var target = TARGETS[opts.mode] || 12;
    var partySize = Math.max(1, opts.partySize || 1);
    var searchMs = opts.searchMs || 2600;
    var loadMs = opts.loadMs || 2200;
    var started = null, cancelled = false;
    return {
      target: target,
      start: function (now) { started = now; },
      cancel: function () { cancelled = true; },
      // tick(now) -> {phase, players, target, progress 0..1, tip, elapsedMs}
      tick: function (now) {
        if (cancelled) return { phase: 'cancelled', players: partySize, target: target, progress: 0, elapsedMs: 0 };
        if (started === null) started = now;
        var t = now - started;
        if (t < searchMs) return { phase: 'searching', players: playersAt(t, target, partySize), target: target, progress: t / (searchMs + loadMs), elapsedMs: t };
        if (t < searchMs + 700) return { phase: 'found', players: target, target: target, progress: t / (searchMs + loadMs), elapsedMs: t };
        if (t < searchMs + 700 + loadMs) {
          var lt = t - searchMs - 700;
          return { phase: 'loading', players: target, target: target, progress: t / (searchMs + 700 + loadMs), tip: TIPS[Math.floor(lt / 1100) % TIPS.length], elapsedMs: t };
        }
        return { phase: 'done', players: target, target: target, progress: 1, elapsedMs: t };
      },
    };
  }
  var api = { TARGETS: TARGETS, TIPS: TIPS, PHASES: PHASES, playersAt: playersAt, createQueue: createQueue };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.PawMatchmaking = api;
})(typeof window !== 'undefined' ? window : globalThis);
