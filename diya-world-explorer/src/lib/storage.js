// Lightweight localStorage persistence so progress survives reloads.
const KEY = 'diya-explorer-progress-v1';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const obj = JSON.parse(raw);
    return {
      xp: obj.xp || 0,
      visited: new Set(obj.visited || []),
      souvenirs: new Set(obj.souvenirs || []),
      badges: new Set(obj.badges || []),
      secrets: new Set(obj.secrets || []),
      journal: obj.journal || [],
    };
  } catch (e) {
    return null;
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({
        xp: state.xp,
        visited: [...state.visited],
        souvenirs: [...state.souvenirs],
        badges: [...state.badges],
        secrets: [...state.secrets],
        journal: state.journal.slice(0, 40),
      })
    );
  } catch (e) {}
}

export function resetProgress() {
  try { localStorage.removeItem(KEY); } catch (e) {}
}
