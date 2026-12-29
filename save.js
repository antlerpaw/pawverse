// The world, lobby and games share one document. Always read before a change.
// Keep an in-memory copy if storage is blocked or full.
let pending = null;
export const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);

export function readSave() {
  if (pending !== null) return JSON.parse(pending);
  try {
    const raw = localStorage.getItem('pawverse');
    if (raw === null) return {};
    try {
      const value = JSON.parse(raw);
      if (isRecord(value)) return value;
    } catch { /* preserve the original before replacing a damaged save */ }
    localStorage.setItem('pawverse-recovery', raw);
  } catch {
    pending = '{}';
  }
  return {};
}

export function writeSave(save) {
  const previous = readSave();
  save.savedAt = new Date().toISOString();
  if (save.coins !== previous.coins || save.coinsEarned !== previous.coinsEarned) {
    save.walletAt = save.savedAt;
  }
  const raw = JSON.stringify(save);
  try {
    localStorage.setItem('pawverse', raw);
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
