import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import BrowserFrame, { type TabId } from './components/BrowserFrame';
import JobsApp from './components/JobsApp';
import MailApp from './components/MailApp';
import WelcomeModal from './components/WelcomeModal';
import { emailCatalog } from './lib/catalog';
import { interpolate, lt } from './lib/localize';
import { useGame } from './store/GameContext';

export default function App() {
  const { state } = useGame();
  const { t, i18n } = useTranslation();
  const [tab, setTab] = useState<TabId>('jobs');
  const [toast, setToast] = useState<string | null>(null);
  const prevCount = useRef(state.inbox.length);

  // Aviso emergente cuando llega un email nuevo
  useEffect(() => {
    if (state.inbox.length > prevCount.current) {
      const latest = state.inbox[0];
      const c = emailCatalog.get(latest.key);
      if (c) {
        setToast(
          interpolate(lt(c.def.subject, i18n.language), {
            name: state.profile.name,
            email: state.profile.email,
            company: lt(c.offer?.company, i18n.language),
            title: lt(c.offer?.title, i18n.language),
          }),
        );
        const id = setTimeout(() => setToast(null), 5000);
        prevCount.current = state.inbox.length;
        return () => clearTimeout(id);
      }
    }
    prevCount.current = state.inbox.length;
  }, [state.inbox, state.profile, i18n.language]);

  useEffect(() => {
    document.title = t('app.title');
  }, [t, i18n.language]);

  return (
    <>
      <BrowserFrame tab={tab} onTab={setTab}>
        {tab === 'jobs' ? <JobsApp /> : <MailApp />}
      </BrowserFrame>

      {toast && (
        <button
          className="toast"
          onClick={() => {
            setTab('mail');
            setToast(null);
          }}
        >
          <strong>📬 {t('mail.newEmail')}</strong>
          <span>{toast}</span>
        </button>
      )}

      {!state.welcomed && <WelcomeModal />}
    </>
  );
}
