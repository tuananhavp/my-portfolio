import type { Metadata } from "next";
import SiteDocument from "@/app/SiteDocument";
import { Page_Text } from "@/constants/text";

export const metadata: Metadata = { description: Page_Text.metaDescription.vi };

export default function VietnameseLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument locale="vi">{children}</SiteDocument>;
}
