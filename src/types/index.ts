export interface Project {
  id: number;
  title: string;
  description: string;
  points?: string[];       
  techStack: string[];
  liveUrl?: string;
  githubUrl: string;
  period?: string;          
  location?: string;      
}

export interface Skill {
  name: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  icon?: string;
}

export interface NavLink {
  label: string;
  href: string;
}