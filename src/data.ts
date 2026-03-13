import { Skill, Project } from "./types";

export const skills: Skill[] = [
  { name: "Frontend", tools: ["React.js", "JavaScript", "HTML/CSS", "GSAP", "TailwindCSS"] },
  { name: "Backend", tools: ["Node.js", "Express.js", "SQL", "MongoDB", "MySQL"] },
  { name: "Core", tools: ["Data Structures & Algorithms", "OOPS", "DBMS", "C++"] },
  { name: "Tools", tools: ["Git/GitHub", "Postman", "AI Tools", "VibeCoding"] },
];

export const projects: Project[] = [
  {
    id: "obeys",
    title: "Obeys Agency",
    description: "Responsive frontend clone of the Obeys Agency website using HTML, CSS, and React. Implemented interactive navigation, service sections, and contact forms, while using cross-device responsiveness with flexbox and grid layouts.",
    tech: "React, Flexbox, CSS Grid",
    link: "https://obeys-agency-clone-theta.vercel.app/",
    image: "https://picsum.photos/seed/obeysagency/800/1000?grayscale",
  },
  {
    id: "resumind",
    title: "RESUMIND",
    description: "Resume Analyzer Web App that lets users upload resumes and get smart, ATS-style feedback based on a given job description. Implemented resume parsing, keyword matching, and programming language detection.",
    tech: "React, Node.js, AI Integration",
    link: "https://college-repo-one.vercel.app/",
    image: "https://picsum.photos/seed/resumindapp/800/1000?grayscale",
  },
  {
    id: "wrapspace",
    title: "WrapSpace",
    description: "Docs-based document editor. Built a web-based text editor that lets users structure documents using dynamic content blocks. Features slash commands, drag-and-drop reordering, and real-time collaboration.",
    tech: "TipTap, Framer Motion, TailwindCSS",
    link: "http://wrapspace.vercel.app/",
    image: "https://picsum.photos/seed/wrapspace/800/1000?grayscale",
  }
];
