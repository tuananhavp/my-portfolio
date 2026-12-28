import { Project } from "@/components/ProjectCard";
import { FaFacebook, FaGitAlt, FaGithub, FaLinkedin, FaNodeJs } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { MdOutlineEmail } from "react-icons/md";
import { RiCss3Fill, RiHtml5Fill, RiNextjsFill, RiReactjsFill, RiTailwindCssFill } from "react-icons/ri";
import { SiExpress, SiFirebase, SiTypescript } from "react-icons/si";
import { TbApi } from "react-icons/tb";

export const Owner_Name = "Ngô Tuấn Anh";
export const Email = "tuananhavp@gmail.com";
export const Github_Href = "https://github.com/tuananhavp";

/** Put the CV in `public/` and set its path here (e.g. "/cv.pdf") to show the "Download CV" button. */
export const Resume_Href: string | undefined = undefined;

/** What the avatar says, one line per click. */
export const Avatar_Lines: { text: string; link?: { label: string; href: string } }[] = [
  { text: "Hi, I'm Tuấn Anh. Nice to meet you!" },
  { text: "I build fast, accessible web apps with ReactJS and Next.js." },
  { text: "I'm looking for a cross-functional team to join." },
  { text: "Want to see what I've made?", link: { label: "See my projects", href: "#project" } },
];

export const Header_Navigation = [
  { name: "Home", href: "home" },
  { name: "About", href: "about" },
  { name: "Skills", href: "skill" },
  { name: "Projects", href: "project" },
];

export const Icon_Navigation = [
  { name: "Email", href: `mailto:${Email}`, icon: <MdOutlineEmail /> },
  { name: "GitHub", href: Github_Href, icon: <FaGithub /> },
  { name: "Facebook", href: "https://facebook.com/anh2xx", icon: <FaFacebook /> },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/tuấn-anh-60aaa7350", icon: <FaLinkedin /> },
];

export const About_Info = [
  {
    title: "Responsibilities",
    description: "Developing and maintaining web applications using ReactJS and Next.js.",
  },
  {
    title: "Education",
    description: "Bachelor's degree in Computer Science.",
  },
  {
    title: "Experience",
    description: "Front-end development with a focus on ReactJS.",
  },
];

export const Skill_Groups = [
  {
    name: "Languages",
    skills: [
      { name: "HTML5", icon: <RiHtml5Fill /> },
      { name: "CSS3", icon: <RiCss3Fill /> },
      { name: "JavaScript", icon: <IoLogoJavascript /> },
      { name: "TypeScript", icon: <SiTypescript /> },
    ],
  },
  {
    name: "Frontend",
    skills: [
      { name: "ReactJS", icon: <RiReactjsFill /> },
      { name: "Next.js", icon: <RiNextjsFill /> },
      { name: "Tailwind CSS", icon: <RiTailwindCssFill /> },
    ],
  },
  {
    name: "Backend & tools",
    skills: [
      { name: "NodeJS", icon: <FaNodeJs /> },
      { name: "Express", icon: <SiExpress /> },
      { name: "Firebase", icon: <SiFirebase /> },
      { name: "RESTful APIs", icon: <TbApi /> },
      { name: "Git", icon: <FaGitAlt /> },
    ],
  },
];

export const Projects_List: Project[] = [
  {
    title: "E-commerce Platform",
    description:
      "A full-featured e-commerce platform with product management, cart functionality, and payment integration.",
    image: "/jinstore.jpg",
    link: "https://ecommerce-project-nine-ashen.vercel.app/",
    github: "https://github.com/tuananhavp/ecommerce-project",
    technologies: ["React", "Next.js", "Firebase", "Tailwind CSS", "Zustand", "React Hook Form", "Zod"],
  },
];
