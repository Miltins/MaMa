import { lv } from './lv';
import { en } from './en';
import { ru } from './ru';

export const locales = ['lv', 'en', 'ru'] as const;
export type Locale = (typeof locales)[number];

/** Latvian is the default language and has no prefix: /rooms/ , /en/rooms/ , /ru/rooms/ */
export const defaultLocale: Locale = 'lv';

const dictionaries = { lv, en, ru };

export function getText(locale: Locale) {
  return dictionaries[locale];
}

/** localePath('en', '/rooms/') gives '/en/rooms/' */
export function localePath(locale: Locale, path: string): string {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

/** Used by getStaticPaths in every page, so one file builds all three languages. */
export function localeRoutes() {
  return locales.map((locale) => ({
    params: { lang: locale === defaultLocale ? undefined : locale },
    props: { locale },
  }));
}
