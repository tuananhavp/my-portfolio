import type { Metadata } from "next";
import { languageAlternates } from "@/constants/locale";
import HomePage from "@/modules/HomePage";

export const metadata: Metadata = { alternates: languageAlternates("vi") };

export default function VietnamesePage() {
  return <HomePage />;
}
