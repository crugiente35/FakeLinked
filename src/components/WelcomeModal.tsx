import { useTranslation } from 'react-i18next';
import { languages } from '../i18n';
import { useGame } from '../store/GameContext';

export default function WelcomeModal() {
  const { state, dispatch } = useGame();
  const { t } = useTranslation();

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="welcome-title">
      <div className="modal">
        <div className="modal__lang">
          <select
            aria-label={t('browser.language')}
            value={state.lang}
            onChange={(e) => dispatch({ type: 'setLang', lang: e.target.value })}
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                🌐 {l.name}
              </option>
            ))}
          </select>
        </div>
        <div className="modal__emoji" aria-hidden>
          🎒
        </div>
        <h1 id="welcome-title">{t('welcome.title')}</h1>
        <p>{t('welcome.p1')}</p>
        <p>{t('welcome.p2')}</p>
        <dl className="id-card">
          <dt>{t('welcome.yourName')}</dt>
          <dd>{state.profile.name}</dd>
          <dt>{t('welcome.yourEmail')}</dt>
          <dd>{state.profile.email}</dd>
        </dl>
        <button className="btn btn--primary btn--lg" autoFocus onClick={() => dispatch({ type: 'start' })}>
          {t('welcome.start')}
        </button>
      </div>
    </div>
  );
}
