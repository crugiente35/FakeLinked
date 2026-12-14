import type { CatalogEmail, OfferDef, StandaloneEmailDef, Trigger } from '../types';

/*
 * Carga automática del contenido:
 *   src/content/offers/*.json  -> ofertas del portal (y los emails que disparan)
 *   src/content/emails/*.json  -> emails sueltos (bienvenida, spam, newsletters...)
 * Basta con añadir/borrar archivos en esas carpetas.
 */
const offerModules = import.meta.glob('../content/offers/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, OfferDef>;

const mailModules = import.meta.glob('../content/emails/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, StandaloneEmailDef>;

export const offers: OfferDef[] = [];
export const emailCatalog = new Map<string, CatalogEmail>();

const byPath = ([a]: [string, unknown], [b]: [string, unknown]) => a.localeCompare(b);

for (const [path, o] of Object.entries(offerModules).sort(byPath)) {
  if (!o?.id || !o.company || !o.title || !o.description) {
    console.warn(`[content] Oferta ignorada (faltan id/company/title/description): ${path}`);
    continue;
  }
  if (offers.some((x) => x.id === o.id)) {
    console.warn(`[content] Oferta ignorada (id duplicado "${o.id}"): ${path}`);
    continue;
  }
  offers.push(o);
  (o.emails ?? []).forEach((def, i) => {
    const key = `offer:${o.id}:${i}`;
    emailCatalog.set(key, { key, def, offer: o });
  });
}

for (const [path, m] of Object.entries(mailModules).sort(byPath)) {
  if (!m?.id || !m.subject || !m.body) {
    console.warn(`[content] Email ignorado (faltan id/subject/body): ${path}`);
    continue;
  }
  const key = `mail:${m.id}`;
  if (emailCatalog.has(key)) {
    console.warn(`[content] Email ignorado (id duplicado "${m.id}"): ${path}`);
    continue;
  }
  emailCatalog.set(key, { key, def: m });
}

export function triggerOf(c: CatalogEmail): Trigger {
  return c.def.trigger ?? (c.offer ? 'apply' : 'start');
}

/** Emails a programar para un disparador */
export function emailsFor(trigger: Trigger, offerId?: string) {
  return [...emailCatalog.values()]
    .filter((c) => triggerOf(c) === trigger && (trigger === 'start' || c.offer?.id === offerId))
    .map((c) => ({ key: c.key, delaySeconds: c.def.delaySeconds ?? 0 }));
}
