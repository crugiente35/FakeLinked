import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { offers } from '../lib/catalog';
import { interpolate, ll, lt } from '../lib/localize';
import { useGame } from '../store/GameContext';

export default function JobsApp() {
  const { state, dispatch } = useGame();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(offers[0]?.id ?? null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return offers;
    return offers.filter((o) =>
      [lt(o.title, lang), lt(o.company, lang), lt(o.location, lang), ...(o.tags ?? [])].join(' ').toLowerCase().includes(q),
    );
  }, [query, lang]);

  const selected = offers.find((o) => o.id === selectedId) ?? null;
  const trending = t('jobs.trending', { returnObjects: true }) as unknown;
  const trendingList = Array.isArray(trending) ? (trending as string[]) : [];

  return (
    <div className="jobs">
      <header className="jobs__head">
        <div className="logo">
          <span className="logo__mark">Lo</span>
          <span className="logo__text">FakeLinked</span>
        </div>
        <input
          className="search"
          type="search"
          placeholder={t('jobs.search')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="jobs__me">
          <div className="avatar" aria-hidden>
            {state.profile.name.charAt(0)}
          </div>
          <span>{state.profile.name}</span>
        </div>
      </header>

      <div className="jobs__grid">
        <aside className="jobs__side">
          <div className="card profile">
            <div className="profile__banner" />
            <div className="avatar avatar--lg" aria-hidden>
              {state.profile.name.charAt(0)}
            </div>
            <h3>{state.profile.name}</h3>
            <p className="muted">{t('jobs.headline')}</p>
            <p className="chip chip--green">🟢 {t('jobs.openToWork')}</p>
            <p className="muted small">{t('jobs.applications', { count: state.applied.length })}</p>
          </div>
          {trendingList.length > 0 && (
            <div className="card">
              <h4>{t('jobs.trendingTitle')}</h4>
              <ul className="trending">
                {trendingList.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        <section className="jobs__list card" aria-label={t('jobs.listTitle')}>
          <h2>{t('jobs.listTitle')}</h2>
          <p className="muted small">{t('jobs.results', { count: filtered.length })}</p>
          {offers.length === 0 && <p className="empty">{t('jobs.noOffersFolder')}</p>}
          <ul>
            {filtered.map((o) => (
              <li key={o.id}>
                <button className={`job ${o.id === selectedId ? 'is-active' : ''}`} onClick={() => setSelectedId(o.id)}>
                  <span className="job__logo">{o.emoji ?? '🏢'}</span>
                  <span className="job__info">
                    <strong>{lt(o.title, lang)}</strong>
                    <span>{lt(o.company, lang)}</span>
                    <span className="muted small">{lt(o.location, lang)}</span>
                    {state.applied.includes(o.id) && <span className="chip chip--green">✓ {t('jobs.applied')}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {offers.length > 0 && filtered.length === 0 && <p className="empty">{t('jobs.noResults')}</p>}
        </section>

        <article className="jobs__detail card">
          {selected ? (
            <Detail key={selected.id} offerId={selected.id} />
          ) : (
            <p className="empty">{t('jobs.selectOne')}</p>
          )}
        </article>
      </div>
    </div>
  );
}

function Detail({ offerId }: { offerId: string }) {
  const { state, dispatch } = useGame();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const o = offers.find((x) => x.id === offerId)!;
  const applied = state.applied.includes(o.id);
  const vars = { name: state.profile.name, email: state.profile.email, company: lt(o.company, lang), title: lt(o.title, lang) };
  const reqs = ll(o.requirements, lang);

  return (
    <>
      <div className="detail__head">
        <span className="job__logo job__logo--lg">{o.emoji ?? '🏢'}</span>
        <div>
          <h2>{lt(o.title, lang)}</h2>
          <p>
            {lt(o.company, lang)} · <span className="muted">{lt(o.location, lang)}</span>
          </p>
          <p className="muted small">
            {[lt(o.posted, lang), o.applicants != null ? t('jobs.applicants', { count: o.applicants }) : '']
              .filter(Boolean)
              .join(' · ')}
          </p>
        </div>
      </div>

      <div className="chips">
        {o.type && <span className="chip">{lt(o.type, lang)}</span>}
        {o.salary && <span className="chip chip--money">💰 {lt(o.salary, lang)}</span>}
        {(o.tags ?? []).map((tag) => (
          <span className="chip" key={tag}>
            {tag}
          </span>
        ))}
      </div>

      <button
        className={`btn btn--primary ${applied ? 'is-done' : ''}`}
        disabled={applied}
        onClick={() => dispatch({ type: 'apply', offerId: o.id })}
      >
        {applied ? `✓ ${t('jobs.applied')}` : t('jobs.apply')}
      </button>
      {applied && <p className="muted small">{t('jobs.appliedHint')}</p>}

      <h3>{t('jobs.about')}</h3>
      <p className="prewrap">{interpolate(lt(o.description, lang), vars)}</p>

      {reqs.length > 0 && (
        <>
          <h3>{t('jobs.requirements')}</h3>
          <ul className="reqs">
            {reqs.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
