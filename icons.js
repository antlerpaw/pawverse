// PawIcons: original hand-drawn-style SVG icon set for Pawverse UI.
// Fortnite lesson: top bar / homebar / cards use drawn icons, not emoji
// and not a wall of text. Every icon is our own simple geometry on a
// 24x24 grid, stroke-based so it stays sharp at 18px and 72px alike.
// Usage: PawIcons.svg('shop', 22) -> inline <svg> string (currentColor).
(function (root) {
  const P = {
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>',
    play: '<path d="M7 4.5v15l13-7.5Z" fill="currentColor" stroke="none"/>',
    discover: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11Z" fill="currentColor" stroke="none"/>',
    library: '<path d="M5 4v16M9.5 4v16M14 5l4 15"/><path d="M3 20h18"/>',
    browse: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    season: '<path d="M12 3l2.2 5.6L20 10l-5.8 1.4L12 17l-2.2-5.6L4 10l5.8-1.4Z"/><path d="M12 17v4"/>',
    shop: '<path d="M4 8h16l-1.4 11a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/>',
    locker: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 9h14M9 6h6"/><circle cx="15.5" cy="14.5" r="1.6" fill="currentColor" stroke="none"/>',
    pass: '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.5a2.5 2.5 0 0 0 0 5V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.5a2.5 2.5 0 0 0 0-5Z"/><path d="M14 6v2M14 11v2M14 16v2"/>',
    crew: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c.8-3 2.8-4.5 5.5-4.5s4.7 1.5 5.5 4.5"/><circle cx="17" cy="9.5" r="2.6"/><path d="M16.5 15c2.2.2 3.6 1.6 4.2 4"/>',
    quests: '<path d="M6 3h12v18l-3-2.4L12 21l-3-2.4L6 21Z"/><path d="M9 8h6M9 12h4"/>',
    compete: '<path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 5H4a3 3 0 0 0 3.4 3M17 5h3a3 3 0 0 1-3.4 3M12 14v3M8.5 20h7M12 17l-1.8 3h3.6Z"/>',
    career: '<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5 7 21l5-2.6L17 21l-1.5-7.5"/><path d="M12 6.2l.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1L9 8.4l2.1-.3Z" fill="currentColor" stroke="none"/>',
    create: '<path d="M14.5 4.5 19.5 9.5 9 20H4v-5Z"/><path d="M12.5 6.5l5 5"/>',
    account: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-3.6 4-5.5 7.5-5.5s6.5 1.9 7.5 5.5"/>',
    friends: '<circle cx="8.5" cy="9" r="3.4"/><path d="M2.8 20c.9-3.2 3-4.8 5.7-4.8s4.8 1.6 5.7 4.8"/><path d="M15.5 6.2a3.4 3.4 0 0 1 0 5.9M17.8 15.4c1.9.6 3 2.1 3.5 4.3"/>',
    coin: '<circle cx="12" cy="12" r="9" fill="#fde047" stroke="#b45309"/><ellipse cx="12" cy="14.6" rx="3.4" ry="2.7" fill="#92400e" stroke="none"/><circle cx="7.6" cy="10.8" r="1.5" fill="#92400e" stroke="none"/><circle cx="10.4" cy="8.4" r="1.6" fill="#92400e" stroke="none"/><circle cx="13.6" cy="8.4" r="1.6" fill="#92400e" stroke="none"/><circle cx="16.4" cy="10.8" r="1.5" fill="#92400e" stroke="none"/>',
    emote: '<circle cx="13" cy="4.6" r="2.2"/><path d="M12.5 8 9 12l3.5 2.5L11 20M12.5 8l4-2.5M9 12l-4.5 1M12.5 14.5 17 18"/>',
    paw: '<ellipse cx="12" cy="15.5" rx="4.6" ry="3.8" fill="currentColor" stroke="none"/><circle cx="5.4" cy="11" r="2" fill="currentColor" stroke="none"/><circle cx="9.2" cy="7.6" r="2.2" fill="currentColor" stroke="none"/><circle cx="14.8" cy="7.6" r="2.2" fill="currentColor" stroke="none"/><circle cx="18.6" cy="11" r="2" fill="currentColor" stroke="none"/>',
    island: '<path d="M3 19c3-1.6 6-1.6 9 0s6 1.6 9 0"/><path d="M12 15V7M12 7c-2.6.2-4.6-1-5.6-3.4C9 3.4 11 4.6 12 7Zm0 0c2.6.2 4.6-1 5.6-3.4C15 3.4 13 4.6 12 7Z"/><path d="M7 15.5c1.6-1 8.4-1 10 0"/>',
    snake: '<path d="M4 18c5 0 3-5 8-5s3-5 7-5"/><circle cx="19.5" cy="7.6" r="1.7" fill="currentColor" stroke="none"/><path d="M4 21h16" stroke-dasharray="2.5 3"/>',
    puppy: '<path d="M6.5 5C4 6 3.4 11 5 14c1.2 2.2 3 .6 3.2-2.6M17.5 5C20 6 20.6 11 19 14c-1.2 2.2-3 .6-3.2-2.6"/><circle cx="12" cy="12" r="6.2"/><circle cx="9.8" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="14.2" cy="11" r="1" fill="currentColor" stroke="none"/><ellipse cx="12" cy="14.4" rx="2.2" ry="1.6"/><path d="M8.6 19.4c2.2 1.3 4.6 1.3 6.8 0"/>',
    rocket: '<path d="M4 16.5 8.5 9h7L20 16.5"/><path d="M4 16.5h16M6.5 20h11"/><circle cx="7.5" cy="18.6" r="1.7"/><circle cx="16.5" cy="18.6" r="1.7"/><path d="M12 9V5.5M9.5 5.5h5"/>',
    hybrid: '<path d="M8 3c0 6 8 6 8 12M16 3c0 6-8 6-8 12M8.6 6.5h6.8M8.6 17.5h6.8M9.8 12h4.4"/>',
    music: '<path d="M9 18.5V6l11-2.5v12"/><circle cx="6.4" cy="18.5" r="2.7"/><circle cx="17.4" cy="15.5" r="2.7"/>',
    brick: '<rect x="3.5" y="6" width="17" height="12" rx="1.5"/><path d="M3.5 10h17M3.5 14h17M9 6v4M15 10v4M9 14v4"/>',
    pawlans: '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><path d="M16.5 14.8v4.4M14.3 17h4.4"/>',
    bed: '<path d="M3 18v-7M3 15h18v3M3 15c3-2.4 6.5-2.6 9-.6h9"/><circle cx="7" cy="11.4" r="1.8"/>',
    skyblock: '<path d="M7 16.5a4 4 0 1 1 .8-7.9A5.2 5.2 0 0 1 18 10a3.6 3.6 0 0 1-1 6.5Z"/><path d="M9 20h6"/>',
    aura: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3.2"/>',
    tanks: '<path d="M3 17.5h13l2.5-3.5H10"/><path d="M13 14V9.5h4.5L21 6"/><rect x="4" y="17.5" width="13" height="3" rx="1.5"/><circle cx="7" cy="19" r=".9" fill="currentColor" stroke="none"/><circle cx="11" cy="19" r=".9" fill="currentColor" stroke="none"/><circle cx="15" cy="19" r=".9" fill="currentColor" stroke="none"/>',
    pawlang: '<rect x="3" y="7" width="18" height="11" rx="2"/><path d="M6.5 10.5h.01M10 10.5h.01M13.5 10.5h.01M17 10.5h.01M7 14.5h10"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 5H4a3 3 0 0 0 3.4 3M17 5h3a3 3 0 0 1-3.4 3M12 14v3M8.5 20h7"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.8Z"/>',
    pickaxe: '<path d="M4 20 14.5 9.5M6.5 5.5C11 3 16.5 3.6 20.5 7c-4.4-.6-8.6.8-11.7 3.9l-2.3-2.3c-.9-1-1.2-2.1 0-3.1Z"/>',
    backpack: '<path d="M6 20v-9a6 6 0 0 1 12 0v9Z"/><path d="M6 14h12M9.5 20v-3.5h5V20M10 5.5a2 2 0 0 1 4 0"/>',
    lock: '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7"/><circle cx="12" cy="15.2" r="1.5" fill="currentColor" stroke="none"/>',
    medal: '<circle cx="12" cy="14.5" r="5.5"/><path d="M8.8 10 6 3.5h4L12 8l2-4.5h4l-2.8 6.5"/><path d="M12 11.8l.8 1.7 1.9.3-1.4 1.3.4 1.9-1.7-.9-1.7.9.4-1.9-1.4-1.3 1.9-.3Z" fill="currentColor" stroke="none"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.5" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.5" fill="currentColor" stroke="none"/>',
    flag: '<path d="M5.5 21V4"/><path d="M5.5 4.8c4-2 7 1.8 12 0v7c-5 1.8-8-2-12 0"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
    heart: '<path d="M12 20.5S4 15.4 4 9.8A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.8c0 5.6-8 10.7-8 10.7Z"/>',
    crown: '<path d="M4 17.5 3 8l5.5 3.6L12 5.5l3.5 6.1L21 8l-1 9.5Z"/><path d="M4.5 20.5h15"/>',
    cake: '<path d="M4 21h16M5 21v-6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6"/><path d="M5 15c2 2 4-1 6 1s4-1 6 0 2 0 2-1"/><path d="M12 13V9M12 5.5c1 1.2 1 2.3 0 3.5-1-1.2-1-2.3 0-3.5Z"/>',
    bone: '<path d="M7.5 16.5a2.6 2.6 0 1 1 3-3.6L15 8.4a2.6 2.6 0 1 1 3.6 3 2.6 2.6 0 1 1-2 3.9l-4.5 4.5a2.6 2.6 0 1 1-3.9 2 2.6 2.6 0 1 1-.7-5.3Z"/>',
  };
  const MODE = { br: 'island', snake: 'snake', puppy: 'puppy', rocket: 'rocket', hybrid: 'hybrid', music: 'music', brick: 'brick', pawlans: 'pawlans', bedwars: 'bed', skyblock: 'skyblock', aura: 'aura', wot: 'tanks', bakery: 'cake', purble: 'cake', pawlang: 'pawlang' };
  const MAX_NAME = 64;
  function safeName(name) { return typeof name === 'string' && name.length <= MAX_NAME ? name : ''; }
  function safeSize(size) { return Number.isFinite(size) ? Math.max(1, Math.min(256, size)) : 22; }
  function svg(name, size) {
    name = safeName(name);
    const body = P[name] || P.paw;
    const s = safeSize(size);
    return `<svg class="pawicon" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
  }
  const api = { svg, names: Object.keys(P), modeIcon: id => svg(MODE[safeName(id)] || 'paw', 30), has: n => { n = safeName(n); return !!P[n]; } };
  root.PawIcons = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
