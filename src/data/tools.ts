import type { IconType } from "react-icons";
import {
  SiDocker, SiExpress, SiFlask, SiGit, SiJavascript, SiMongodb, SiNextdotjs,
  SiNodedotjs, SiPostgresql, SiPython, SiReact, SiTailwindcss, SiTypescript,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

type Tool = { name: string; kind: string; icon: IconType; color: string };

export const tools: Tool[] = [
  { name: "React", kind: "Interface library", icon: SiReact, color: "#087ea4" },
  { name: "Next.js", kind: "React framework", icon: SiNextdotjs, color: "#000000" },
  { name: "TypeScript", kind: "Language", icon: SiTypescript, color: "#3178c6" },
  { name: "JavaScript", kind: "Language", icon: SiJavascript, color: "#c9a800" },
  { name: "Node.js", kind: "Server runtime", icon: SiNodedotjs, color: "#3c873a" },
  { name: "Express", kind: "Server framework", icon: SiExpress, color: "#000000" },
  { name: "Python", kind: "Language", icon: SiPython, color: "#3776ab" },
  { name: "Java", kind: "Language", icon: FaJava, color: "#d9730d" },
  { name: "Tailwind CSS", kind: "Styling", icon: SiTailwindcss, color: "#0891b2" },
  { name: "Flask", kind: "Server framework", icon: SiFlask, color: "#1c8399" },
  { name: "MongoDB", kind: "Database", icon: SiMongodb, color: "#2f9e44" },
  { name: "PostgreSQL", kind: "Database", icon: SiPostgresql, color: "#336791" },
  { name: "Docker", kind: "Containers", icon: SiDocker, color: "#1d7fd1" },
  { name: "Git", kind: "Version control", icon: SiGit, color: "#e44c30" },
];
