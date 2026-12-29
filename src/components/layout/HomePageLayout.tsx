import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";
import MotionProvider from "@/components/layout/MotionProvider";
import React from "react";

const HomePageLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <MotionProvider>
      <Header />
      <main>{children}</main>
      {/* The year comes from here because this runs on the server only. The pages are built in advance: a year worked out in
          the browser would differ from the built one after New Year, and React would throw the whole page away. */}
      <Footer year={new Date().getFullYear()} />
    </MotionProvider>
  );
};

export default HomePageLayout;
