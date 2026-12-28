import React from "react";

const variants = {
  primary: "bg-accent text-background hover:bg-accent-hover",
  secondary: "border border-line text-foreground hover:border-accent hover:text-accent",
};

/** The button look, for elements that are not links. */
export const buttonClasses = (variant: keyof typeof variants) =>
  `inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition duration-200 motion-safe:active:scale-95 ${variants[variant]}`;

interface ButtonLinkProps extends React.ComponentProps<"a"> {
  variant?: keyof typeof variants;
}

/**
 * A link that looks like a button. The whole pill is the link, so every pixel of it is clickable.
 * A plain <a> on purpose: with next/link, keyboard focus stays behind when jumping to a section, and files like the CV
 * would be downloaded in advance.
 */
const ButtonLink = ({ variant = "primary", className = "", children, ...props }: ButtonLinkProps) => (
  <a className={`${buttonClasses(variant)} ${className}`} {...props}>
    {children}
  </a>
);

export default ButtonLink;
