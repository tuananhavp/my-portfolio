import React from "react";
import { motion } from "motion/react";
import { reveal, revealViewport } from "@/constants/motion";

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const Section = ({ id, title, children }: SectionProps) => (
  <section id={id} className="py-14 md:py-20">
    <motion.div
      className="page-width"
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <h2 className="mb-8 text-4xl font-bold tracking-tight md:mb-12 md:text-5xl">{title}</h2>
      {children}
    </motion.div>
  </section>
);

export default Section;
