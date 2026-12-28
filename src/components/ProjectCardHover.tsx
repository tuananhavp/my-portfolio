import React from "react";
import { motion, Variants } from "framer-motion";
import { Project } from "./ProjectCard";
import { ProjectLink } from "./ProjectLink";

interface ProjectCardHoverContentProps {
  project: Project;
  isActive: boolean;
  onViewDetails: () => void;
}

const overlayVariants: Variants = {
  hidden: { opacity: 0, y: 20, transition: { duration: 0.3, ease: "easeOut" } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

// `custom` is the delay in seconds before the element fades in.
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: (delay: number) => ({ opacity: 1, y: 0, transition: { delay, duration: 0.2 } }),
};

const chipVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (delay: number) => ({ opacity: 1, scale: 1, transition: { delay, duration: 0.2 } }),
};

const featureVariants: Variants = {
  hidden: { opacity: 0, x: -5 },
  visible: (delay: number) => ({ opacity: 1, x: 0, transition: { delay, duration: 0.2 } }),
};

/**
 * Always mounted, even while invisible, so that its links can be reached with the keyboard and by screen readers.
 */
export const ProjectCardHoverContent = ({ project, isActive, onViewDetails }: ProjectCardHoverContentProps) => {
  return (
    <motion.div
      initial="hidden"
      animate={isActive ? "visible" : "hidden"}
      variants={overlayVariants}
      className={`absolute inset-0 bg-gradient-to-t from-black/95 via-black/90 to-black/85 backdrop-blur-sm z-10 p-5 flex flex-col ${
        isActive ? "" : "pointer-events-none"
      }`}
    >
      <motion.div variants={itemVariants} custom={0.1} className="mb-3">
        <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
        <p className="text-sm text-gray-300 line-clamp-2">{project.description}</p>
      </motion.div>

      {project.technologies && project.technologies.length > 0 && (
        <motion.div variants={itemVariants} custom={0.2} className="mb-3">
          <h4 className="text-sm font-medium text-gray-400 mb-1">Technologies</h4>
          <div className="flex flex-wrap gap-1">
            {project.technologies.map((tech, idx) => (
              <motion.span
                key={idx}
                variants={chipVariants}
                custom={0.2 + idx * 0.05}
                className="text-xs bg-white/10 text-blue-300 rounded-full px-2 py-1"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}

      {project.features && project.features.length > 0 && (
        <motion.div variants={itemVariants} custom={0.3} className="mb-3">
          <h4 className="text-sm font-medium text-gray-400 mb-1">Key Features</h4>
          <ul className="text-xs text-gray-300 list-disc pl-4 space-y-1">
            {project.features.slice(0, 3).map((feature, idx) => (
              <motion.li key={idx} variants={featureVariants} custom={0.3 + idx * 0.05}>
                {feature}
              </motion.li>
            ))}
            {project.features.length > 3 && (
              <motion.li variants={featureVariants} custom={0.45}>
                And more...
              </motion.li>
            )}
          </ul>
        </motion.div>
      )}

      <div className="flex-grow"></div>

      <motion.div variants={itemVariants} custom={0.4} className="flex justify-between items-center mt-2">
        <div className="flex space-x-2">
          {project.link && <ProjectLink href={project.link} type="demo" size="small" />}

          {project.github && <ProjectLink href={project.github} type="code" size="small" />}
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="text-xs text-white/80 hover:text-white transition-colors duration-200 underline cursor-pointer"
          onClick={onViewDetails}
        >
          View Details
        </motion.button>
      </motion.div>
    </motion.div>
  );
};
