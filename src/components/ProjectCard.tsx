import React from "react";
import Image from "next/image";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import ButtonLink from "@/components/ButtonLink";
import { useText } from "@/components/layout/LocaleProvider";
import { Text } from "@/constants/locale";
import { Page_Text } from "@/constants/text";

export interface Project {
  title: Text;
  description: Text;
  image: string;
  link?: string;
  github?: string;
  technologies?: string[];
  features?: Text[];
}

const ProjectCard = ({ project }: { project: Project }) => {
  const t = useText();

  return (
    <article className="grid overflow-hidden rounded-3xl bg-surface lg:grid-cols-[3fr_2fr]">
      <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]">
        <Image
          src={project.image}
          alt={`${t(Page_Text.screenshotOf)} ${t(project.title)}`}
          fill
          sizes="(min-width: 1152px) 650px, (min-width: 1024px) 60vw, 100vw"
          className="object-cover object-left-top"
        />
      </div>

      <div className="flex flex-col justify-center p-6 md:p-10 lg:p-6 xl:p-10">
        <h3 className="text-2xl font-bold text-balance md:text-3xl">{t(project.title)}</h3>
        <p className="mt-4 leading-relaxed text-muted">{t(project.description)}</p>

        {project.features && project.features.length > 0 && (
          <ul className="mt-4 list-disc space-y-1 pl-5 text-muted">
            {project.features.map((feature) => (
              <li key={feature.en}>{t(feature)}</li>
            ))}
          </ul>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label={t(Page_Text.technologies)}>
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
              {t(Page_Text.liveDemo)}
              <FaExternalLinkAlt className="text-sm" aria-hidden="true" />
            </ButtonLink>
          )}
          {project.github && (
            <ButtonLink href={project.github} target="_blank" rel="noopener noreferrer" variant="secondary">
              <FaGithub aria-hidden="true" />
              {t(Page_Text.sourceCode)}
            </ButtonLink>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
