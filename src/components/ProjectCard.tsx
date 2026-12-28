"use client";
import React, { useCallback, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ProjectModal } from "./ProjectModal";
import { ProjectCardHoverContent } from "./ProjectCardHover";

export interface Project {
  title: string;
  description: string;
  image: string;
  link?: string;
  github?: string;
  technologies?: string[];
  features?: string[];
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  // Hover (mouse) and keyboard focus reveal the details. Touch has neither, so a tap opens the modal instead.
  const isActive = isHovered || isFocused;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          delay: index * 0.1,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        className="cursor-pointer"
        onPointerEnter={(e) => e.pointerType !== "touch" && setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        onFocus={(e) => setIsFocused(e.target.matches(":focus-visible"))}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setIsFocused(false)}
        onClick={(e) => {
          // The links and button inside the card handle their own clicks.
          if (!(e.target as HTMLElement).closest("a, button")) openModal();
        }}
      >
        {/* Only this inner card lifts. If the hover area moved too, it would flicker under a cursor on its edge. */}
        <div
          className={`bg-[#171717] rounded-lg transition-all duration-300 p-2 relative overflow-clip h-[300px] ${
            isActive ? "-translate-y-[5px] motion-reduce:translate-y-0 shadow-xl" : "shadow-md"
          }`}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full rounded-lg overflow-hidden"
          >
            <Image
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover rounded-lg"
              width={400}
              height={400}
              priority={index < 2} // Load first two images with priority
            />
          </motion.div>

          {/* Visual only: the same title is exposed as a heading by ProjectCardHoverContent. */}
          <motion.div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent px-4 pb-4 pt-10"
            initial={{ opacity: 1 }}
            animate={{ opacity: isActive ? 0 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-xl font-semibold text-white">{project.title}</p>
            <p className="hidden text-sm text-gray-300 [@media(hover:none)]:block">Tap for details</p>
          </motion.div>

          <ProjectCardHoverContent project={project} isActive={isActive} onViewDetails={openModal} />
        </div>
      </motion.div>

      <ProjectModal project={project} isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
};

export default ProjectCard;
