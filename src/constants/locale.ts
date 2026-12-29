export type Locale = "en" | "vi";

/** A text in every language. Leaving one out is a type error. */
export type Text = Record<Locale, string>;

/** Where each language lives. English keeps the address the site already had. */
export const Locale_Path: Record<Locale, string> = { en: "/", vi: "/vi" };

/** Each language is named in that language, so its own speakers recognise it. */
export const Locale_Name: Record<Locale, string> = { en: "English", vi: "Tiếng Việt" };

/** For a page's metadata: tells search engines that the languages are versions of the same page. */
export const languageAlternates = (locale: Locale) => ({
  canonical: Locale_Path[locale],
  languages: { ...Locale_Path, "x-default": Locale_Path.en },
});
