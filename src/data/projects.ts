import { type Project, type Skill } from "../types";

export const projects: Project[] = [
  {
  id: 3,
  title: "SPENDWISE",
  description: "A sleek Next.js expense tracker with a dark glassmorphism UI, real-time categorization, color-coded Material Symbols icons, and date-grouped entries with confirmation-guarded deletions.",
  techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
  liveUrl: "",
  githubUrl: "https://github.com/adhilah/spendwise",
},
  {
    id: 2,
    title: "MAISON BEAN",
    description: "Mobile-first coffee shop e-commerce platform with RBAC authentication, drink customization, real-time price updates, and admin analytics dashboard.",
    techStack: ["React.js", "JavaScript", "Tailwind CSS", "JSON Server"],
    liveUrl: "",
    githubUrl: "https://github.com/adhilah/Maison-Bean",
  },
  {
    id: 1,
    title: "FIT COACH",
    description: "Cross-platform fitness club management system with ML meal recommendations, real-time chat, multi-role dashboards, and automated membership management.",
    techStack: ["Python", "Flutter", "MySQL"],
    liveUrl: "",
    githubUrl: "https://github.com/adhilah/fitcoach",
  },
];

export const skills: Skill[] = [
  { name: "React.js", level: "Advanced" },
  { name: "JavaScript", level: "Advanced" },
  { name: "TypeScript", level: "Advanced" },
  { name: "Tailwind CSS", level: "Advanced" },
  { name: "HTML5 & CSS3", level: "Advanced" },
  { name: "Context API", level: "Advanced" },
  { name: "Python", level: "Intermediate" },
  { name: "Django", level: "Intermediate" },
  { name: "MySQL", level: "Intermediate" },
  { name: "REST APIs", level: "Intermediate" },
  { name: "Git & GitHub", level: "Intermediate" },
  { name: "Flutter", level: "Beginner" },
];