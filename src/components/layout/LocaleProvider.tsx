"use client";
import React, { createContext, useContext } from "react";
import { Locale, Text } from "@/constants/locale";

const LocaleContext = createContext<Locale>("en");

const LocaleProvider = ({ locale, children }: Readonly<{ locale: Locale; children: React.ReactNode }>) => (
  <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
);

export default LocaleProvider;

export const useLocale = () => useContext(LocaleContext);

/** Gives a function that picks the page's language out of a text. */
export const useText = () => {
  const locale = useLocale();
  return (text: Text) => text[locale];
};
