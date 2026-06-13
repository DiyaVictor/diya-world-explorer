import {
  createContext, useContext, useReducer, useRef, useCallback, useEffect, useMemo,
} from 'react';
import { XP, BADGES, rankFor, COMPLETION_TOTAL, SECRET_LOCATIONS } from '../data/gamification.js';
import { DEST_MAP, HERO_ACCENT } from '../data/destinations.js';
import { loadProgress, saveProgress } from '../lib/storage.js';

const GameContext = createContext(null);

const persisted = loadProgress();

const initialState = {
  xp: persisted?.xp ?? 0,
  visited: persisted?.visited ?? new Set(),
  souvenirs: persisted?.souvenirs ?? new Set(),
  badges: persisted?.badges ?? new Set(),
  secrets: persisted?.secrets ?? new Set(),
  journal: persisted?.journal ?? [{ t: timeStamp(), msg: 'Boarding complete. Flight AD-2026 ready for departure.' }],
  activeDest: 'hero',          // current section in view
  characterMood: 'idle',       // idle | walking | discover | celebrate
  passportOpen: false,
  // transient signal for toasts/effects, consumed by the UI layer
  lastEvent: null,
};

function timeStamp() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function reducer(state, action) {
  switch (action.type) {
    case 'XP': {
      return { ...state, xp: state.xp + action.amount };
    }
    case 'VISIT': {
      if (state.visited.has(action.id)) return state;
      const visited = new Set(state.visited).add(action.id);
      return { ...state, visited, xp: state.xp + XP.visitDestination };
    }
    case 'SOUVENIR': {
      if (state.souvenirs.has(action.id)) return state;
      const souvenirs = new Set(state.souvenirs).add(action.id);
      return { ...state, souvenirs, xp: state.xp + XP.collectSouvenir };
    }
    case 'SECRET': {
      if (state.secrets.has(action.id)) return state;
      const secrets = new Set(state.secrets).add(action.id);
      return { ...state, secrets, xp: state.xp + XP.secretFound };
    }
    case 'BADGE': {
      if (state.badges.has(action.id)) return state;
      const def = BADGES[action.id];
      const badges = new Set(state.badges).add(action.id);
      return { ...state, badges, xp: state.xp + (def?.xp ?? 0) };
    }
    case 'JOURNAL': {
      return { ...state, journal: [{ t: timeStamp(), msg: action.msg }, ...state.journal].slice(0, 40) };
    }
    case 'ACTIVE': {
      return { ...state, activeDest: action.id };
    }
    case 'MOOD': {
      return { ...state, characterMood: action.mood };
    }
    case 'PASSPORT': {
      return { ...state, passportOpen: action.open };
    }
    case 'EVENT': {
      return { ...state, lastEvent: action.event };
    }
    default:
      return state;
  }
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const moodTimer = useRef(null);

  // Persist on every meaningful change.
  useEffect(() => { saveProgress(state); }, [state.xp, state.visited, state.souvenirs, state.badges, state.secrets, state.journal]);

  const emit = useCallback((event) => dispatch({ type: 'EVENT', event }), []);
  const journal = useCallback((msg) => dispatch({ type: 'JOURNAL', msg }), []);

  const flashMood = useCallback((mood, ms = 2600) => {
    dispatch({ type: 'MOOD', mood });
    clearTimeout(moodTimer.current);
    moodTimer.current = setTimeout(() => dispatch({ type: 'MOOD', mood: 'idle' }), ms);
  }, []);

  const unlockBadge = useCallback((id) => {
    setTimeout(() => {
      dispatch({ type: 'BADGE', id });
    }, 0);
  }, []);

  // Public API consumed by components.
  const api = useMemo(() => ({
    state,
    rank: rankFor(state.xp),
    completion: Math.round(
      (state.visited.size + state.souvenirs.size + Math.min(4, state.badges.size)) / COMPLETION_TOTAL * 100
    ),
    badgeCount: state.visited.size + state.souvenirs.size,
    accentFor: (id) => DEST_MAP[id]?.accent ?? HERO_ACCENT,

    addXP: (amount) => dispatch({ type: 'XP', amount }),

    visit(id) {
      if (state.visited.has(id)) return;
      dispatch({ type: 'VISIT', id });
      const d = DEST_MAP[id];
      journal(`Arrived in ${d.name} — passport stamped`);
      emit({ kind: 'visa', icon: '🛂', title: 'VISA STAMPED', desc: `${d.name} — stop ${d.stop} of 6` });
      flashMood('discover');
      // World complete?
      const after = new Set(state.visited).add(id);
      if (after.size === 6) { unlockBadge('world'); flashMood('celebrate', 3200); }
    },

    collectSouvenir(id) {
      if (state.souvenirs.has(id)) return;
      dispatch({ type: 'SOUVENIR', id });
      const d = DEST_MAP[id];
      journal(`Collected souvenir ${d.souvenir.icon} (${d.souvenir.name}) in ${d.name}`);
      emit({ kind: 'souvenir', icon: d.souvenir.icon, title: 'SOUVENIR COLLECTED', desc: `${d.souvenir.name} — added to your passport` });
      flashMood('celebrate');
      const after = new Set(state.souvenirs).add(id);
      if (after.size === 6) unlockBadge('collector');
    },

    findSecret(id, label) {
      if (state.secrets.has(id)) return;
      dispatch({ type: 'SECRET', id });
      journal(`Rare discovery — ${label}`);
      emit({ kind: 'secret', icon: '🔍', title: 'SECRET LOCATION', desc: label });
      flashMood('discover');
      const after = new Set(state.secrets).add(id);
      if (after.size === SECRET_LOCATIONS.length) unlockBadge('cartographer');
    },

    badge(id) {
      if (state.badges.has(id)) return;
      dispatch({ type: 'BADGE', id });
      const def = BADGES[id];
      if (def) {
        journal(`Achievement — ${def.desc}`);
        emit({ kind: 'badge', icon: def.icon, title: 'ACHIEVEMENT UNLOCKED', desc: def.desc });
      }
    },

    setActive: (id) => dispatch({ type: 'ACTIVE', id }),
    setMood: (mood) => dispatch({ type: 'MOOD', mood }),
    flashMood,
    openPassport: () => dispatch({ type: 'PASSPORT', open: true }),
    closePassport: () => dispatch({ type: 'PASSPORT', open: false }),
    journal,
    emit,
  }), [state, journal, emit, flashMood, unlockBadge]);

  return <GameContext.Provider value={api}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside <GameProvider>');
  return ctx;
}
