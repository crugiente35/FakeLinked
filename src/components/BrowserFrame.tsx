import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { languages } from '../i18n';
import { useGame } from '../store/GameContext';

export type TabId = 'jobs' | 'mail';

interface Props {
  tab: TabId;
  onTab: (t: TabId) => void;
  children: ReactNode;
}

export default function BrowserFrame({ tab, onTab, children }: Props) {
  const { state, dispatch } = useGame();
  const { t } = useTranslation();
  const [menu, setMenu] = useState(false);
  const unread = state.inbox.filter((m) => !m.read).length;

  return (
    <div className="browser">
      <div className="browser__top">
        <div className="browser__dots" aria-hidden>
          <i /> <i /> <i />
        </div>
        <div className="browser__tabs" role="tablist">
          <button role="tab" aria-selected={tab === 'jobs'} className={`btab ${tab === 'jobs' ? 'is-active' : ''}`} onClick={() => onTab('jobs')}>
            <span className="btab__icon btab__icon--jobs">Lo</span>
            <span className="btab__title">{t('tabs.jobs')}</span>
          </button>
          <button role="tab" aria-selected={tab === 'mail'} className={`btab ${tab === 'mail' ? 'is-active' : ''}`} onClick={() => onTab('mail')}>
            <span className="btab__icon">✉️</span>
            <span className="btab__title">{t('tabs.mail')}</span>
            {unread > 0 && <span className="badge" aria-label={t('mail.unread', { count: unread })}>{unread}</span>}
          </button>
        </div>
      </div>

      <div className="browser__bar">
        <div className="browser__url" title={t(`browser.address.${tab}`)}>
          🔒 {t(`browser.address.${tab}`)}
        </div>
        <label className="browser__lang">
          <span className="sr-only">{t('browser.language')}</span>
          🌐
          <select value={state.lang} onChange={(e) => dispatch({ type: 'setLang', lang: e.target.value })}>
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name}
              </option>
            ))}
          </select>
        </label>
        <div className="browser__menu">
          <button className="iconbtn" aria-label={t('browser.menu')} onClick={() => setMenu((m) => !m)}>
            ⋮
          </button>
          {menu && (
            <div className="menu" onMouseLeave={() => setMenu(false)}>
              <div className="menu__me">
                <strong>{state.profile.name}</strong>
                <span>{state.profile.email}</span>
              </div>
              <button
                onClick={() => {
                  setMenu(false);
                  if (window.confirm(t('browser.resetConfirm'))) dispatch({ type: 'reset' });
                }}
              >
                ↺ {t('browser.reset')}
              </button>
            </div>
          )}
        </div>
      </div>

      <main className="browser__page">{children}</main>
    </div>
  );
}
