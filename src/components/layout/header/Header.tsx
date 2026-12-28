"use client";
import MenuIcon from "@/components/tiptap-icons/MenuIcon";
import { Header_Navigation } from "@/constants";
import { useMotionValueEvent, useScroll } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";

const Header = () => {
  const { scrollY } = useScroll();
  const [activeSection, setActiveSection] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const calculateActiveSection = () => {
      const sections = Header_Navigation.map((item) => document.getElementById(item.href)).filter(Boolean);
      if (sections.length === 0) return 0;

      // The last section can be too short to ever reach the header, so the end of the page always belongs to it.
      if (window.innerHeight + latest >= document.documentElement.scrollHeight - 2) return sections.length - 1;

      const headerHeight = 120;

      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= headerHeight + 80 && rect.bottom > headerHeight) {
          return i;
        }
      }
      if (latest < 50) return 0;

      const lastSection = sections.length > 0 ? sections[sections.length - 1] : null;

      if (lastSection && lastSection.getBoundingClientRect().top < headerHeight) {
        return sections.length - 1;
      }

      return activeSection;
    };
    const newActiveSection = calculateActiveSection();
    if (newActiveSection !== activeSection) {
      setActiveSection(newActiveSection);
    }
  });

  // The browser follows the link itself, so keyboard focus moves along and it also works from the 404 page.
  const handleNavClick = (index: number) => {
    setActiveSection(index);
    setIsSidebarOpen(false);
  };

  useEffect(() => {
    if (!isSidebarOpen) return;

    document.body.style.overflow = "hidden";

    // The menu only exists below Tailwind's `md` breakpoint: close it when the screen grows past that (e.g. rotation),
    // otherwise it would disappear while still blocking scroll.
    const desktop = window.matchMedia("(min-width: 48rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsSidebarOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      document.body.style.overflow = "";
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isSidebarOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-background">
        <div className="page-width flex h-16 items-center justify-between">
          <div className="text-lg font-bold">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo-dark.svg"
                alt="Personal Logo for NTA"
                height={40}
                width={40}
                className="inline-block mr-2"
              />
            </Link>
          </div>
          <nav aria-label="Main">
            <ul className="hidden items-center gap-10 md:flex">
              {Header_Navigation.map((item, index) => (
                <li key={`nav-${index}`}>
                  <a
                    href={`/#${item.href}`}
                    onClick={() => handleNavClick(index)}
                    aria-current={activeSection === index ? "true" : undefined}
                    className={`relative py-2 font-medium transition duration-200 hover:text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:rounded-full after:bg-accent after:transition-transform after:duration-300 ${
                      activeSection === index ? "text-foreground after:scale-x-100" : "text-muted after:scale-x-0"
                    }`}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="-mr-1.5 flex size-11 cursor-pointer items-center justify-center md:hidden"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              aria-label="Open menu"
              aria-expanded={isSidebarOpen}
            >
              <MenuIcon className="size-8" />
            </button>
          </nav>
        </div>
      </header>

      <Sidebar
        activeSection={activeSection}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        handleNavClick={handleNavClick}
      />
    </>
  );
};

export default Header;
