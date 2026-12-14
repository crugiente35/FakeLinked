import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { emailCatalog } from '../lib/catalog';
import { interpolate, lt, slug } from '../lib/localize';
import { useGame } from '../store/GameContext';

export default function MailApp() {
  const { state, dispatch } = useGame();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [openKey, setOpenKey] = useState<string | null>(null);

  const fmt = useMemo(() => new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' }), [lang]);

  const rows = state.inbox
    .map((m) => ({ m, c: emailCatalog.get(m.key) }))
    .filter((r): r is { m: typeof r.m; c: NonNullable<typeof r.c> } => !!r.c)
    .map(({ m, c }) => {
      const vars = {
        name: state.profile.name,
        email: state.profile.email,
        company: lt(c.offer?.company, lang),
        title: lt(c.offer?.title, lang),
      };
      return {
        key: m.key,
        read: m.read,
        date: m.receivedAt,
        fromName: lt(c.def.fromName, lang),
        fromAddress: c.def.fromAddress ?? (c.offer ? `careers@${slug(lt(c.offer.company, 'en'))}.example` : 'team@fakeLinked.example'),
        subject: interpolate(lt(c.def.subject, lang), vars),
        body: interpolate(lt(c.def.body, lang), vars),
      };
    });

  const current = rows.find((r) => r.key === openKey) ?? null;
  const unread = rows.filter((r) => !r.read).length;

  function open(key: string) {
    setOpenKey(key);
    dispatch({ type: 'read', key });
  }

  return (
    <div className={`mail ${current ? 'has-open' : ''}`}>
      <aside className="mail__side">
        <div className="mail__brand">✉️ PigeonMail</div>
        <div className="mail__me">
          <strong>{state.profile.name}</strong>
          <span title={state.profile.email}>{state.profile.email}</span>
        </div>
        <div className="mail__folder is-active">
          📥 {t('mail.inbox')} {unread > 0 && <span className="badge">{unread}</span>}
        </div>
        {unread > 0 && (
          <button className="linkbtn" onClick={() => dispatch({ type: 'markAllRead' })}>
            {t('mail.markAllRead')}
          </button>
        )}
      </aside>

      <section className="mail__list">
        <h2>{t('mail.inbox')}</h2>
        {rows.length === 0 && <p className="empty">{t('mail.empty')}</p>}
        <ul>
          {rows.map((r) => (
            <li key={r.key}>
              <button className={`mrow ${r.read ? '' : 'is-unread'} ${r.key === openKey ? 'is-active' : ''}`} onClick={() => open(r.key)}>
                <span className="mrow__from">{r.fromName}</span>
                <span className="mrow__date">{fmt.format(r.date)}</span>
                <span className="mrow__subject">{r.subject}</span>
                <span className="mrow__snippet">{r.body.replace(/\s+/g, ' ').slice(0, 80)}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <article className="mail__view">
        {current ? (
          <>
            <button className="linkbtn mail__back" onClick={() => setOpenKey(null)}>
              ← {t('mail.back')}
            </button>
            <h2>{current.subject}</h2>
            <div className="mail__meta">
              <div className="avatar" aria-hidden>
                {current.fromName.charAt(0)}
              </div>
              <div>
                <strong>{current.fromName}</strong> <span className="muted">&lt;{current.fromAddress}&gt;</span>
                <div className="muted small">
                  {t('mail.to')}: {state.profile.email} · {fmt.format(current.date)}
                </div>
              </div>
              <button
                className="btn btn--ghost"
                onClick={() => {
                  dispatch({ type: 'delete', key: current.key });
                  setOpenKey(null);
                }}
              >
                🗑 {t('mail.delete')}
              </button>
            </div>
            <div className="prewrap mail__body">{current.body}</div>
          </>
        ) : (
          <p className="empty">{t('mail.selectOne')}</p>
        )}
      </article>
    </div>
  );
}
