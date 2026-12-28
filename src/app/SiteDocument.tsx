import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import HomePageLayout from "@/components/layout/HomePageLayout";
import LocaleProvider from "@/components/layout/LocaleProvider";
import { Accent_Restore_Script } from "@/constants/accent";
import { Locale } from "@/constants/locale";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin", "vietnamese"],
});

/**
 * Opens an address with a `#section` straight at that section. The stylesheet's smooth scrolling would otherwise show the
 * top of the page first and then ride down, for instance after switching language.
 */
const Hash_Jump_Script = `if(location.hash){var h=document.documentElement;h.style.scrollBehavior="auto";addEventListener("load",function(){setTimeout(function(){h.style.scrollBehavior=""})})}`;

/** The whole document in one language: `<html>`, header, content and footer. */
const SiteDocument = ({ locale, children }: Readonly<{ locale: Locale; children: React.ReactNode }>) => (
  // suppressHydrationWarning: the scripts below add styles to <html> before React starts.
  <html lang={locale} className={plusJakartaSans.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: Accent_Restore_Script }} />
      <script dangerouslySetInnerHTML={{ __html: Hash_Jump_Script }} />
      {/* Sections start hidden and are revealed by script. */}
      <noscript>
        <style>{"section > div { opacity: 1 !important; transform: none !important; }"}</style>
      </noscript>
    </head>
    <body className="antialiased">
      <LocaleProvider locale={locale}>
        <HomePageLayout>{children}</HomePageLayout>
      </LocaleProvider>
    </body>
  </html>
);

export default SiteDocument;
