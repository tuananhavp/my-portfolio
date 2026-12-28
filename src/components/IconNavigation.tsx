import React from "react";

interface IconNavigationProps {
  item: {
    name: string;
    href: string;
    icon: React.ReactNode;
  };
}

const IconNavigation = ({ item }: IconNavigationProps) => {
  // A mail link opens the mail app; giving it a new tab would leave an empty one behind.
  const newTab = item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <a
      href={item.href}
      aria-label={item.name}
      className="flex size-11 items-center justify-center rounded-full text-2xl transition duration-200 hover:text-accent"
      {...newTab}
    >
      {item.icon}
    </a>
  );
};

export default IconNavigation;
