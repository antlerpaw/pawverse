// The world, lobby and games share one document. Always read before a change.
// Keep an in-memory copy if storage is blocked or full.
let pending = null;
export const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);

// pex i senis: keep their legacy save fields intact while repairing shared fields.
const defaults = () => ({ xp: 0, bones: 0, coins: 300, coinsEarned: 0, owned: ['pink'], cosmetics: [], songs: [], visited: [], questClaimed: [], modeXp: {}, loadout: {}, passes: {}, stats: {}, lobby: {} });
const safeCount = value => Number.isSafeInteger(value) && value >= 0 ? value : 0;
function normalizeSave(value) {
  const save = isRecord(value) ? { ...value } : {};
  const base = defaults();
  for (const [key, fallback] of Object.entries(base)) {
    if (save[key] === undefined || save[key] === null) save[key] = fallback;
  }
  for (const key of ['xp', 'bones', 'coins', 'coinsEarned']) save[key] = safeCount(save[key]);
  for (const key of ['owned', 'cosmetics', 'songs', 'visited', 'questClaimed']) {
    save[key] = Array.isArray(save[key]) ? [...new Set(save[key].filter(item => typeof item === 'string'))] : base[key];
  }
  for (const key of ['modeXp', 'loadout', 'passes', 'stats', 'lobby']) {
    if (!isRecord(save[key])) save[key] = {};
  }
  for (const key of Object.keys(save.modeXp)) save.modeXp[key] = safeCount(save.modeXp[key]);
  for (const key of Object.keys(save.stats)) save.stats[key] = safeCount(save.stats[key]);
  for (const key of Object.keys(save.loadout)) if (typeof save.loadout[key] !== 'string') delete save.loadout[key];
  return save;
}

export function readSave() {
  if (pending !== null) {
    try { return normalizeSave(JSON.parse(pending)); } catch { pending = null; }
  }
  try {
    const raw = localStorage.getItem('pawverse');
    if (raw === null) return {};
    try {
      const value = JSON.parse(raw);
      if (isRecord(value)) return normalizeSave(value);
    } catch { /* preserve the original before replacing a damaged save */ }
    localStorage.setItem('pawverse-recovery', raw);
  } catch {
    pending = '{}';
  }
  return normalizeSave({});
}

export function writeSave(save) {
  if (!isRecord(save)) save = {};
  save = normalizeSave(save);
  const previous = readSave();
  save.savedAt = new Date().toISOString();
  // Keep legacy items undated; record only additions observed during a save.
  const dates = { ...(isRecord(previous.lockerDates) ? previous.lockerDates : {}), ...(isRecord(save.lockerDates) ? save.lockerDates : {}) };
  for (const key of ['owned', 'cosmetics']) {
    const before = Array.isArray(previous[key]) ? previous[key] : [];
    for (const id of save[key]) {
      const dateKey = key + ':' + id;
      if (!before.includes(id) && !Object.hasOwn(dates, dateKey)) dates[dateKey] = save.savedAt;
    }
  }
  save.lockerDates = dates;
  if (save.coins !== previous.coins || save.coinsEarned !== previous.coinsEarned) {
    save.walletAt = save.savedAt;
  }
  const raw = JSON.stringify(save);
  try {
    localStorage.setItem('pawverse', raw);
    try { localStorage.removeItem('pawverse-recovery'); } catch { /* recovery copy is optional */ }
    pending = null;
    return true;
  } catch {
    pending = raw;
    return false;
  }
}

const languages = ['en', 'pl', 'sz'];
export function language() {
  const query = new URLSearchParams(location.search).get('lang');
  if (languages.includes(query)) return query;
  try {
    for (const key of ['paw-lang', 'pawverse-lang']) {
      const value = localStorage.getItem(key);
      if (languages.includes(value)) return value;
    }
  } catch { /* private browsing */ }
  return 'en';
}

export function setLanguage(lang) {
  if (!languages.includes(lang)) return;
  document.documentElement.lang = lang;
  try {
    localStorage.setItem('pawverse-lang', lang);
    localStorage.setItem('paw-lang', lang);
  } catch { /* still switch for this page */ }
  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = el.dataset[lang] || el.dataset.en;
  });
  document.dispatchEvent(new Event('paw-language'));
}
