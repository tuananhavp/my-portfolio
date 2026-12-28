import React from "react";
import Image from "next/image";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import ButtonLink from "@/components/ButtonLink";

export interface Project {
  title: string;
  description: string;
  image: string;
  link?: string;
  github?: string;
  technologies?: string[];
  features?: string[];
}

const ProjectCard = ({ project }: { project: Project }) => (
  <article className="grid overflow-hidden rounded-3xl bg-surface lg:grid-cols-[3fr_2fr]">
    <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]">
      <Image
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        fill
        sizes="(min-width: 1152px) 650px, (min-width: 1024px) 60vw, 100vw"
        className="object-cover object-left-top"
      />
    </div>

    <div className="flex flex-col justify-center p-6 md:p-10 lg:p-6 xl:p-10">
      <h3 className="text-2xl font-bold md:text-3xl">{project.title}</h3>
      <p className="mt-4 leading-relaxed text-muted">{project.description}</p>

      {project.features && project.features.length > 0 && (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-muted">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      )}

      {project.technologies && project.technologies.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((tech) => (
            <li key={tech} className="rounded-full border border-line px-3 py-1 text-sm">
              {tech}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        {project.link && (
          <ButtonLink href={project.link} target="_blank" rel="noopener noreferrer">
            Live demo
            <FaExternalLinkAlt className="text-sm" aria-hidden="true" />
          </ButtonLink>
        )}
        {project.github && (
          <ButtonLink href={project.github} target="_blank" rel="noopener noreferrer" variant="secondary">
            <FaGithub aria-hidden="true" />
            Source code
          </ButtonLink>
        )}
      </div>
    </div>
  </article>
);

export default ProjectCard;
