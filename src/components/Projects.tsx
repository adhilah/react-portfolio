// components/Projects.tsx
import { type FC } from "react";
import { projects } from "../data/projects";

const Projects: FC = () => {
  return (
    <section id="projects" className="projects-section">

      {/* Section Header */}
      <div className="section-header reveal">
        <div>
          <p className="section-label">Selected Work</p>
          <h2 className="section-title">PROJECTS</h2>
        </div>
        <span className="section-count">0{projects.length} Projects</span>
      </div>

      {/* Project List */}
      <div className="project-list">
        {projects.map((project, index) => (
          <a
            key={project.id}
            href={project.liveUrl || project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-row reveal"
          >
            {/* Number */}
            <span className="project-num">0{index + 1}</span>

            {/* Info */}
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>

            {/* Tags */}
            <div className="project-tags">
              {project.techStack.map((tech) => (
                <span key={tech} className="project-tag">{tech}</span>
              ))}
            </div>

            {/* Arrow */}
            <span className="project-arrow">↗</span>
          </a>
        ))}
      </div>

    </section>
  );
};

export default Projects;