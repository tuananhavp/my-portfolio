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
      <Footer />
    </MotionProvider>
  );
};

export default HomePageLayout;
