// components/ProjectCard.tsx
import { type FC } from "react";
import { type Project } from "../types";

interface Props {
  project: Project;
}

const ProjectCard: FC<Props> = ({ project }) => {
  return (
    <div className="card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="tech-stack">
        {project.techStack.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
      <a href={project.githubUrl}>GitHub</a>
      {project.liveUrl && <a href={project.liveUrl}>Live Demo</a>}
    </div>
  );
};

export default ProjectCard;