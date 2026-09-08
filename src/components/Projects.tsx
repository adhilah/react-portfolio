import { type FC } from "react";
import { motion } from "framer-motion";
import { projects } from "../data/projects";

const Projects: FC = () => {
  return (
    <section id="projects" className="projects-section">

      {/* Section Header */}
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div>
          <p className="section-label">Selected work</p>
          <h2 className="section-title">Projects</h2>
        </div>
        <span className="section-count">0{projects.length} Projects</span>
      </motion.div>

      {/* Project List */}
      <div className="project-list">
        {projects.map((project, index) => (
          <motion.a
            key={project.id}
            href={project.liveUrl || project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-row"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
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
          </motion.a>
        ))}
      </div>

    </section>
  );
};

export default Projects;
