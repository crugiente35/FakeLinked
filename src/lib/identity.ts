import type { Profile } from '../types';

const FIRST = ['Alex', 'Sam', 'Noa', 'Leo', 'Iris', 'Mateo', 'Lucía', 'Hugo', 'Marta', 'Dani', 'Eva', 'Nico', 'Sara', 'Pablo'];
const LAST = ['García', 'Novak', 'Rossi', 'Martín', 'López', 'Schmidt', 'Silva', 'Costa', 'Ferrer', 'Moreau'];
const DOMAINS = ['pigeonmail.example', 'correoloco.example', 'mailito.example', 'buzonjunior.example'];

const ascii = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

/** Genera nombre + email aleatorio (dominios .example: nunca existirán de verdad) */
export function randomProfile(): Profile {
  const first = pick(FIRST);
  const last = pick(LAST);
  const n = Math.floor(1000 + Math.random() * 9000);
  return {
    name: `${first} ${last}`,
    email: `${ascii(first)}.${ascii(last)}${n}@${pick(DOMAINS)}`,
  };
}
