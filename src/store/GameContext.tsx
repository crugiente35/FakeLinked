import { createContext, useContext, useEffect, useReducer, type Dispatch, type ReactNode } from 'react';
import i18n, { defaultLanguage } from '../i18n';
import { emailsFor } from '../lib/catalog';
import { randomProfile } from '../lib/identity';
import { clearSession, loadSession, saveSession } from '../lib/storage';
import type { Session } from '../types';

type Action =
  | { type: 'start' }
  | { type: 'tick'; now: number }
  | { type: 'apply'; offerId: string }
  | { type: 'read'; key: string }
  | { type: 'markAllRead' }
  | { type: 'delete'; key: string }
  | { type: 'setLang'; lang: string }
  | { type: 'reset' };

function freshSession(lang: string): Session {
  return {
    version: 1,
    lang,
    profile: randomProfile(),
    welcomed: false,
    applied: [],
    inbox: [],
    scheduled: [],
  };
}

/** Programa emails (sin duplicar los ya recibidos o ya programados) */
function schedule(state: Session, items: { key: string; delaySeconds: number }[], now: number): Session {
  const have = new Set([...state.inbox.map((m) => m.key), ...state.scheduled.map((s) => s.key)]);
  const add = items
    .filter((i) => !have.has(i.key))
    .map((i) => ({ key: i.key, deliverAt: now + i.delaySeconds * 1000 }));
  return add.length ? { ...state, scheduled: [...state.scheduled, ...add] } : state;
}

function reducer(state: Session, action: Action): Session {
  switch (action.type) {
    case 'start': {
      if (state.welcomed) return state;
      return schedule({ ...state, welcomed: true }, emailsFor('start'), Date.now());
    }
    case 'tick': {
      const due = state.scheduled.filter((s) => s.deliverAt <= action.now);
      if (!due.length) return state;
      return {
        ...state,
        scheduled: state.scheduled.filter((s) => s.deliverAt > action.now),
        inbox: [...state.inbox, ...due.map((d) => ({ key: d.key, receivedAt: d.deliverAt, read: false }))].sort(
          (a, b) => b.receivedAt - a.receivedAt,
        ),
      };
    }
    case 'apply': {
      if (state.applied.includes(action.offerId)) return state;
      return schedule(
        { ...state, applied: [...state.applied, action.offerId] },
        emailsFor('apply', action.offerId),
        Date.now(),
      );
    }
    case 'read':
      return { ...state, inbox: state.inbox.map((m) => (m.key === action.key ? { ...m, read: true } : m)) };
    case 'markAllRead':
      return { ...state, inbox: state.inbox.map((m) => ({ ...m, read: true })) };
    case 'delete':
      return { ...state, inbox: state.inbox.filter((m) => m.key !== action.key) };
    case 'setLang':
      return { ...state, lang: action.lang };
    case 'reset':
      clearSession();
      return freshSession(state.lang);
  }
}

const Ctx = createContext<{ state: Session; dispatch: Dispatch<Action> } | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => loadSession() ?? freshSession(defaultLanguage));

  // Guardado automático de la sesión
  useEffect(() => saveSession(state), [state]);

  // Idioma de la UI sincronizado con la sesión
  useEffect(() => {
    if (i18n.language !== state.lang) void i18n.changeLanguage(state.lang);
    document.documentElement.lang = state.lang;
  }, [state.lang]);

  // Reloj del juego: entrega los emails programados (también los que vencieron con la pestaña cerrada)
  useEffect(() => {
    dispatch({ type: 'tick', now: Date.now() });
    const id = setInterval(() => dispatch({ type: 'tick', now: Date.now() }), 1000);
    return () => clearInterval(id);
  }, []);

  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>;
}

export function useGame() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useGame must be used inside <GameProvider>');
  return ctx;
}
