import { createContext, useContext } from 'react';
import type { Lang, Content } from '../i18n/content';
import { CONTENT } from '../i18n/content';

export interface LangContextValue {
  lang: Lang;
  t: Content;
  /** e.g. '' for EN, '/zh' for ZH */
  prefix: string;
  /** path without the language prefix, e.g. '/demo/cabinet' */
  pathname: string;
  /** navigate to the same path in the other language */
  switchLang: (to: Lang) => string;
}

export const LangContext = createContext<LangContextValue>({
  lang: 'en',
  t: CONTENT.en,
  prefix: '',
  pathname: '/',
  switchLang: () => '/',
});

export function useLang() {
  return useContext(LangContext);
}
