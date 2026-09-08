import { type Project, type Skill } from "../types";

export const projects: Project[] = [
  {
    id: 4,
    title: "TECHLOOP",
    description:
        "A developer learning platform that brings together coding education, programming practice, technology contributions, and technical discussions, built with ASP.NET Core, React, TypeScript, Dapper, and PostgreSQL.",
    techStack: [
      "ASP.NET Core",
      "C#",
      "React.js",
      "PostgreSQL",
      "Dapper",
      "CQRS",
      "MediatR",
      "JWT"
    ],
    liveUrl: "",
    githubUrl: "https://github.com/athilauv/TechLoop",
  },
    {
  id: 3,
  title: "SPENDWISE",
  description: "A sleek Next.js expense tracker with a dark glassmorphism UI, real-time categorization, color-coded Material Symbols icons, and date-grouped entries with confirmation-guarded deletions.",
  techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
  liveUrl: "",
  githubUrl: "https://github.com/athilauv/spendwise",
},
  {
  id: 2,
  title: "MAISON BEAN",
  description:
    "Enterprise-style coffee shop e-commerce platform featuring ASP.NET Core REST APIs, Clean Architecture, CQRS, MediatR, JWT authentication, RBAC, AI-powered recommendations, semantic search, and modern React.js dashboards.",
  techStack: [
    "ASP.NET Core",
    "C#",
    "React.js",
    "SQL Server",
    "EF Core",
    "CQRS",
    "MediatR",
    "JWT"
  ],
  liveUrl: "",
  githubUrl: "https://github.com/athilauv/Maison-Bean",
},
  {
    id: 1,
    title: "FIT COACH",
    description: "Cross-platform fitness club management system with ML meal recommendations, real-time chat, multi-role dashboards, and automated membership management.",
    techStack: ["Python", "Flutter", "MySQL"],
    liveUrl: "",
    githubUrl: "https://github.com/athilauv/fitcoach",
  },
];

export const skills: Skill[] = [
  { name: "ASP.NET Core", level: "Advanced" },
  { name: "C#", level: "Advanced" },
  { name: "REST APIs", level: "Advanced" },
  { name: "SQL Server", level: "Advanced" },
  { name: "Entity Framework Core", level: "Advanced" },

  { name: "Clean Architecture", level: "Intermediate" },
  { name: "CQRS", level: "Intermediate" },
  { name: "MediatR", level: "Intermediate" },
  { name: "JWT Authentication", level: "Intermediate" },
  { name: "React.js", level: "Intermediate" },

  { name: "Tailwind CSS", level: "Intermediate" },
  { name: "MySQL", level: "Intermediate" },
  { name: "Git & GitHub", level: "Intermediate" },
  { name: "Docker", level: "Beginner" },
  { name: "RAG & Semantic Search", level: "Beginner" },
];