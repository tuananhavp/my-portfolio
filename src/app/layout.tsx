import type { Metadata } from "next";
import { Site_Url } from "@/constants";
import { Page_Text } from "@/constants/text";

export const metadata: Metadata = {
  metadataBase: new URL(Site_Url),
  title: "Portfolio",
  description: Page_Text.metaDescription.en,
  icons: {
    icon: "/logo-dark.svg",
    shortcut: "/logo-dark.svg",
    apple: "/logo-dark.svg",
  },
};

/** Next.js needs this file, but `<html>` is rendered by SiteDocument, once per language, because its `lang` differs. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
