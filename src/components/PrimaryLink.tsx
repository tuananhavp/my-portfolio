import Link from "next/link";
import React from "react";

const baseClasses =
  "inline-flex items-center rounded-full backdrop-blur-lg border border-white/30 bg-gradient-to-tr from-black/50 to-black/40 shadow-lg " +
  "hover:shadow-2xl hover:shadow-white/20 active:scale-95 active:rotate-0 transition-all duration-300 ease-out cursor-pointer " +
  "hover:border-white/30 hover:bg-gradient-to-tr hover:from-white/10 hover:to-black/40 group relative overflow-hidden";

/** Pill-shaped call to action. The whole pill is the link. Pass padding and text size through `className`. */
const PrimaryLink = ({ children, className = "", ...props }: React.ComponentProps<typeof Link>) => (
  <Link className={`${baseClasses} ${className}`} {...props}>
    {children}
  </Link>
);

export default PrimaryLink;
