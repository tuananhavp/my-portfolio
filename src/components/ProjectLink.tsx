import React from "react";
import PrimaryLink from "@/components/PrimaryLink";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

interface ProjectLinkProps {
  href: string;
  type: "demo" | "code";
  size: "small" | "large";
}

export const ProjectLink = ({ href, type, size }: ProjectLinkProps) => {
  const isSmall = size === "small";

  return (
    <PrimaryLink
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`hover:scale-105 ${isSmall ? "px-3 py-1.5 text-xs" : "px-6 py-2 text-sm lg:text-base"}`}
    >
      {type === "demo" ? (
        <>
          <FaExternalLinkAlt className={isSmall ? "h-3.5 w-3.5 mr-1" : "h-5 w-5 mr-2"} />
          {isSmall ? "Demo" : "View Live Demo"}
        </>
      ) : (
        <>
          <FaGithub className={isSmall ? "h-3.5 w-3.5 mr-1" : "h-5 w-5 mr-2"} />
          {isSmall ? "Code" : "View Source Code"}
        </>
      )}
    </PrimaryLink>
  );
};
