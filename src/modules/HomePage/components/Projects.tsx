import React from "react";
import { FaArrowRight } from "react-icons/fa";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";
import { Github_Href, Projects_List } from "@/constants";

const Projects = () => (
  <Section id="project" title="Projects">
    <div className="grid gap-8">
      {Projects_List.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </div>

    <a
      href={Github_Href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-10 inline-flex items-center gap-2 font-semibold text-accent transition duration-200 hover:text-accent-hover"
    >
      See more on GitHub
      <FaArrowRight className="text-sm" aria-hidden="true" />
    </a>
  </Section>
);

export default Projects;
