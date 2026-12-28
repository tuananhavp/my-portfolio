import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import HomePageLayout from "@/components/layout/HomePageLayout";
import { Accent_Restore_Script } from "@/constants/accent";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "A showcase of Tuan Anh's work and skills",
  icons: {
    icon: "/logo-dark.svg",
    shortcut: "/logo-dark.svg",
    apple: "/logo-dark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the accent script adds a style to <html> before React starts.
    <html lang="en" className={plusJakartaSans.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: Accent_Restore_Script }} />
        {/* Sections start hidden and are revealed by script. */}
        <noscript>
          <style>{"section > div { opacity: 1 !important; transform: none !important; }"}</style>
        </noscript>
      </head>
      <body className="antialiased">
        <HomePageLayout>{children}</HomePageLayout>
      </body>
    </html>
  );
}
