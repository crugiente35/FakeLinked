import type { LList, LText } from '../types';

/** Orden de búsqueda de idioma: exacto (es-MX) → base (es) → en → es */
function chain(lang: string): string[] {
  const base = lang.split('-')[0];
  return [...new Set([lang, base, 'en', 'es'])];
}

export function lt(v: LText | undefined, lang: string): string {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  for (const l of chain(lang)) if (v[l]) return v[l];
  return Object.values(v)[0] ?? '';
}

export function ll(v: LList | undefined, lang: string): string[] {
  if (v == null) return [];
  if (Array.isArray(v)) return v;
  for (const l of chain(lang)) if (v[l]) return v[l];
  return Object.values(v)[0] ?? [];
}

export function interpolate(s: string, vars: Record<string, string>): string {
  return s.replace(/\{\{(\w+)\}\}/g, (m, k: string) => vars[k] ?? m);
}

export function slug(s: string): string {
  return (
    s
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'company'
  );
}
