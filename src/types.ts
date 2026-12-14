/** Texto traducible: un string simple o un objeto { es: "...", en: "..." } */
export type LText = string | Record<string, string>;
/** Lista traducible: string[] o { es: [...], en: [...] } */
export type LList = string[] | Record<string, string[]>;

export type Trigger = 'apply' | 'start';

/** Un email que se enviará a la bandeja del jugador */
export interface EmailDef {
  fromName: LText;
  /** Si se omite: careers@<empresa>.example (ofertas) o team@fakeLinked.example */
  fromAddress?: string;
  subject: LText;
  /** Admite {{name}}, {{email}}, {{company}}, {{title}} */
  body: LText;
  /** 'apply' (por defecto en ofertas) = al candidatarse; 'start' (por defecto en content/emails) = al empezar la partida */
  trigger?: Trigger;
  /** Segundos de retraso desde el disparador (por defecto 0) */
  delaySeconds?: number;
}

export interface StandaloneEmailDef extends EmailDef {
  id: string;
}

export interface OfferDef {
  id: string;
  emoji?: string;
  company: LText;
  title: LText;
  location?: LText;
  salary?: LText;
  type?: LText;
  posted?: LText;
  applicants?: number;
  tags?: string[];
  description: LText;
  requirements?: LList;
  emails?: EmailDef[];
}

export interface CatalogEmail {
  key: string; // "offer:<offerId>:<n>" | "mail:<id>"
  def: EmailDef;
  offer?: OfferDef;
}

export interface Profile {
  name: string;
  email: string;
}

export interface InboxEntry {
  key: string;
  receivedAt: number;
  read: boolean;
}

export interface Scheduled {
  key: string;
  deliverAt: number;
}

export interface Session {
  version: 1;
  lang: string;
  profile: Profile;
  welcomed: boolean;
  applied: string[];
  inbox: InboxEntry[];
  scheduled: Scheduled[];
}
