import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { loadSession } from './lib/storage';

/*
 * Cada archivo src/locales/<codigo>.json es un idioma.
 * Para añadir uno nuevo basta con copiar en.json, traducirlo y cambiar "meta.name".
 */
const modules = import.meta.glob('./locales/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, { meta?: { name?: string } } & Record<string, unknown>>;

export const resources: Record<string, { translation: Record<string, unknown> }> = {};
export const languages: { code: string; name: string }[] = [];

for (const [path, json] of Object.entries(modules)) {
  const code = path.match(/\/([^/]+)\.json$/)![1];
  resources[code] = { translation: json };
  languages.push({ code, name: json.meta?.name ?? code });
}
languages.sort((a, b) => a.code.localeCompare(b.code));

function initialLanguage(): string {
  const saved = loadSession()?.lang;
  if (saved && resources[saved]) return saved;
  const nav = (navigator.language || 'en').split('-')[0];
  return resources[nav] ? nav : resources.en ? 'en' : languages[0].code;
}

export const defaultLanguage = initialLanguage();

i18n.use(initReactI18next).init({
  resources,
  lng: defaultLanguage,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
