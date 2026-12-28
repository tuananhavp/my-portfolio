import { Project } from "@/components/ProjectCard";
import { FaFacebook, FaGitAlt, FaGithub, FaLinkedin, FaNodeJs } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { MdOutlineEmail } from "react-icons/md";
import { RiCss3Fill, RiHtml5Fill, RiNextjsFill, RiReactjsFill, RiTailwindCssFill } from "react-icons/ri";
import { SiExpress, SiFirebase, SiTypescript } from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { Text } from "@/constants/locale";

export const Owner_Name = "Ngô Tuấn Anh";
export const Email = "tuananhavp@gmail.com";
/** The address of the live site. Search engines need it to connect the English and Vietnamese pages. */
export const Site_Url = "https://my-portfolio-eight-phi-34.vercel.app";
export const Github_Href = "https://github.com/tuananhavp";

/** Put the CV in `public/` and set its path here (e.g. "/cv.pdf") to show the "Download CV" button. */
export const Resume_Href: string | undefined = undefined;

/** What the avatar says, one line per click. */
export const Avatar_Lines: { text: Text; link?: { label: Text; href: string } }[] = [
  { text: { en: "Hi, I'm Tuấn Anh. Nice to meet you!", vi: "Xin chào, tôi là Tuấn Anh. Rất vui được gặp bạn!" } },
  {
    text: {
      en: "I build fast, accessible web apps with ReactJS and Next.js.",
      vi: "Tôi dùng ReactJS và Next.js để làm những ứng dụng web nhanh và dễ tiếp cận.",
    },
  },
  {
    text: {
      en: "I'm looking for a cross-functional team to join.",
      vi: "Tôi đang tìm cơ hội làm việc trong một đội ngũ đa chức năng.",
    },
  },
  {
    text: { en: "Want to see what I've made?", vi: "Bạn có muốn xem những gì tôi đã làm không?" },
    link: { label: { en: "See my projects", vi: "Xem dự án của tôi" }, href: "#project" },
  },
];

export const Header_Navigation: { name: Text; href: string }[] = [
  { name: { en: "Home", vi: "Trang chủ" }, href: "home" },
  { name: { en: "About", vi: "Giới thiệu" }, href: "about" },
  { name: { en: "Skills", vi: "Kỹ năng" }, href: "skill" },
  { name: { en: "Projects", vi: "Dự án" }, href: "project" },
];

export const Icon_Navigation = [
  { name: "Email", href: `mailto:${Email}`, icon: <MdOutlineEmail /> },
  { name: "GitHub", href: Github_Href, icon: <FaGithub /> },
  { name: "Facebook", href: "https://facebook.com/anh2xx", icon: <FaFacebook /> },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/tuấn-anh-60aaa7350", icon: <FaLinkedin /> },
];

export const About_Info: { title: Text; description: Text }[] = [
  {
    title: { en: "Responsibilities", vi: "Công việc" },
    description: {
      en: "Developing and maintaining web applications using ReactJS and Next.js.",
      vi: "Phát triển và bảo trì ứng dụng web bằng ReactJS và Next.js.",
    },
  },
  {
    title: { en: "Education", vi: "Học vấn" },
    description: { en: "Bachelor's degree in Computer Science.", vi: "Cử nhân Khoa học máy tính." },
  },
  {
    title: { en: "Experience", vi: "Kinh nghiệm" },
    description: { en: "Front-end development with a focus on ReactJS.", vi: "Phát triển front-end, tập trung vào ReactJS." },
  },
];

export const Skill_Groups: { name: Text; skills: { name: string; icon: React.ReactNode }[] }[] = [
  {
    name: { en: "Languages", vi: "Ngôn ngữ" },
    skills: [
      { name: "HTML5", icon: <RiHtml5Fill /> },
      { name: "CSS3", icon: <RiCss3Fill /> },
      { name: "JavaScript", icon: <IoLogoJavascript /> },
      { name: "TypeScript", icon: <SiTypescript /> },
    ],
  },
  {
    name: { en: "Frontend", vi: "Frontend" },
    skills: [
      { name: "ReactJS", icon: <RiReactjsFill /> },
      { name: "Next.js", icon: <RiNextjsFill /> },
      { name: "Tailwind CSS", icon: <RiTailwindCssFill /> },
    ],
  },
  {
    name: { en: "Backend & tools", vi: "Backend & công cụ" },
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
    // "\u00a0" is a space that never breaks, so a line cannot end in the middle of a Vietnamese word.
    title: { en: "E-commerce Platform", vi: "Website thương\u00a0mại điện\u00a0tử" },
    description: {
      en: "A full-featured e-commerce platform with product management, cart functionality, and payment integration.",
      vi: "Website bán hàng đầy đủ tính năng, có quản lý sản phẩm, giỏ hàng và tích hợp thanh toán.",
    },
    image: "/jinstore.jpg",
    link: "https://ecommerce-project-nine-ashen.vercel.app/",
    github: "https://github.com/tuananhavp/ecommerce-project",
    technologies: ["React", "Next.js", "Firebase", "Tailwind CSS", "Zustand", "React Hook Form", "Zod"],
  },
];
