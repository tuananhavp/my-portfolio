"use client";
import { useLocale, useText } from "@/components/layout/LocaleProvider";
import { Header_Navigation, Icon_Navigation } from "@/constants";
import { Locale_Path } from "@/constants/locale";
import { Page_Text } from "@/constants/text";
import { motion } from "framer-motion";
import Image from "next/image";
import React, { useCallback, useRef } from "react";
import IconNavigation from "@/components/IconNavigation";
import { useDialogFocus } from "@/hooks/useDialogFocus";
import { IoMdClose } from "react-icons/io";

interface SidebarProps {
  activeSection: number;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
  handleNavClick: (index: number) => void;
}

const Sidebar = ({ activeSection, isSidebarOpen, setIsSidebarOpen, handleNavClick }: SidebarProps) => {
  const t = useText();
  const homePath = Locale_Path[useLocale()];
  const sidebarRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeSidebar = useCallback(() => setIsSidebarOpen(false), [setIsSidebarOpen]);
  useDialogFocus(isSidebarOpen, closeSidebar, sidebarRef, closeButtonRef);

  return (
    <>
      {isSidebarOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black z-50 md:hidden"
            onClick={closeSidebar}
          />

          <motion.div
            ref={sidebarRef}
            role="dialog"
            aria-modal="true"
            aria-label={t(Page_Text.menu)}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 20 }}
            className="fixed top-0 right-0 h-full w-64 bg-surface z-50 shadow-xl md:hidden flex flex-col overflow-y-auto overflow-x-hidden"
          >
            <div className="flex justify-between items-center p-4 border-b border-line">
              <div className="flex items-center">
                <Image
                  src="/logo-dark.svg"
                  alt={t(Page_Text.logo)}
                  height={40}
                  width={40}
                  className="inline-block mr-2"
                />
                <h2 className="text-xl font-bold">{t(Page_Text.menu)}</h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeSidebar}
                className="-mr-1 flex size-11 cursor-pointer items-center justify-center hover:text-accent"
                aria-label={t(Page_Text.closeMenu)}
              >
                <IoMdClose className="text-2xl" />
              </button>
            </div>

            <ul className="py-4">
              {Header_Navigation.map((item, index) => (
                <motion.li
                  key={`mobile-nav-${index}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="px-4 py-3"
                >
                  <a
                    href={`${homePath}#${item.href}`}
                    onClick={() => handleNavClick(index)}
                    className={`block w-full text-lg ${
                      activeSection === index ? "font-semibold" : "text-muted hover:text-foreground"
                    }`}
                  >
                    <div className="flex items-center">
                      <div
                        className={`w-1 h-6 rounded-r mr-3 transition-colors duration-300 ${
                          activeSection === index ? "bg-accent" : "bg-transparent"
                        }`}
                      />
                      {t(item.name)}
                    </div>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="mt-auto px-4 pb-8">
              <div className="border-t border-line pt-4 flex justify-center">
                {Icon_Navigation.map((item) => (
                  <IconNavigation key={item.name} item={item} />
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </>
  );
};

export default Sidebar;
