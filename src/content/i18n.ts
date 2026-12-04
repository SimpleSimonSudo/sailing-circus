/**
 * i18n helpers. English lives at "/", German at "/de/".
 * Only pages in BILINGUAL exist in both languages (legal pages are German only).
 */
import { en, type Dict } from './en';
import { de } from './de';

export const dicts: Record<'en' | 'de', Dict> = { en, de };

/** English paths (with trailing slash) that also exist under /de/ */
export const BILINGUAL = ['/', '/partner/', '/thank-you/', '/thank-you/error/'];

const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`);

/** path without the /de prefix, e.g. "/de/partner/" → "/partner/" */
export function enPath(path: string): string {
  const p = norm(path);
  return p === '/de/' ? '/' : p.startsWith('/de/') ? p.slice(3) : p;
}

/** the same page in the other language */
export function altLangPath(path: string): string {
  const p = norm(path);
  const isDe = p === '/de/' || p.startsWith('/de/');
  return isDe ? enPath(p) : `/de${p}`;
}
