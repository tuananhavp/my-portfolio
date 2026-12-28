import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { useText } from "@/components/layout/LocaleProvider";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";
import { Github_Href, Projects_List } from "@/constants";
import { Page_Text } from "@/constants/text";

const Projects = () => {
  const t = useText();

  return (
    <Section id="project" title={t(Page_Text.projectsTitle)}>
      <div className="grid gap-8">
        {Projects_List.map((project) => (
          <ProjectCard key={project.title.en} project={project} />
        ))}
      </div>

      <a
        href={Github_Href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center gap-2 font-semibold text-accent transition duration-200 hover:text-accent-hover"
      >
        {t(Page_Text.moreOnGithub)}
        <FaArrowRight className="text-sm" aria-hidden="true" />
      </a>
    </Section>
  );
};

export default Projects;
