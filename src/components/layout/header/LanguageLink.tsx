import React from "react";
import { useLocale } from "@/components/layout/LocaleProvider";
import { Locale_Name, Locale_Path } from "@/constants/locale";

/** Opens the page in the other language. `hash` keeps the visitor at the section they were reading. */
const LanguageLink = ({ hash }: { hash: string }) => {
  const other = useLocale() === "en" ? "vi" : "en";

  return (
    <a
      href={`${Locale_Path[other]}${hash}`}
      hrefLang={other}
      lang={other}
      className="rounded-full border border-line px-3 py-2 text-center text-sm font-semibold transition duration-200 hover:border-accent hover:text-accent md:px-4"
    >
      {Locale_Name[other]}
    </a>
  );
};

export default LanguageLink;
