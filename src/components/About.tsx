import { type FC } from "react";
import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const viewport = { once: true, amount: 0.3 };

const About: FC = () => {
  return (
    <section id="about" className="about-section">

      {/* Header */}
      <motion.div
        className="about-header"
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={fadeUp}
      >
        <p className="section-label">Who I am</p>
        <div className="about-header-row">
          <h2 className="section-title">About me</h2>
          <span className="about-header-badge">Based in Abu Dhabi, UAE</span>
        </div>
      </motion.div>

      {/* Main Grid */}
      <div className="about-grid">

        {/* Left — image */}
        <motion.div
          className="about-img-wrapper"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="about-img-frame" aria-hidden />
          <div className="about-img-inner">
            <img src="/aathila_uv.jpeg" alt="Athila UV" className="about-img" />
          </div>
          <div className="about-img-tag">
            <span className="status-dot" />
            <span>Available for full-time roles</span>
          </div>
        </motion.div>

        {/* Right — content */}
        <div className="about-right">

          <motion.p className="about-quote" initial="hidden" whileInView="show" viewport={viewport} variants={fadeUp}>
            I build <span className="about-quote-accent">secure, scalable</span> backend systems and enterprise-grade APIs with .NET.
          </motion.p>

          <motion.p className="about-text" initial="hidden" whileInView="show" viewport={viewport} variants={fadeUp}>
            I'm a <strong>.NET Developer</strong> specializing in ASP.NET Core, C#, SQL Server, and modern
            API development. Currently working as a <strong>.NET Developer Intern</strong> at Bridgeon
            Solutions LLP, where I design and develop secure REST APIs, optimize database performance,
            and contribute to production-grade business applications.
          </motion.p>

          <motion.p className="about-text" initial="hidden" whileInView="show" viewport={viewport} variants={fadeUp}>
            My expertise includes <strong>Clean Architecture, CQRS, MediatR, Entity Framework Core,
            JWT Authentication, and SQL Server</strong>. I enjoy solving complex backend challenges,
            designing maintainable systems, and building AI-powered solutions using RAG Architecture,
            Semantic Search, and Prompt Engineering while following SOLID principles and Agile practices.
          </motion.p>

          {/* Stats */}
          <motion.div className="about-stats" initial="hidden" whileInView="show" viewport={viewport} variants={fadeUp}>
            <div className="about-stat">
              <strong>10+</strong>
              <span>API Endpoints</span>
            </div>
            <div className="about-stat">
              <strong>15+</strong>
              <span>Bugs Fixed</span>
            </div>
            <div className="about-stat">
              <strong>25%</strong>
              <span>Query Optimization</span>
            </div>
          </motion.div>

          {/* Tags */}
          <motion.div className="about-tags" initial="hidden" whileInView="show" viewport={viewport} variants={fadeUp}>
            {[
              "ASP.NET Core",
              "C#",
              "React.js",
              "SQL Server",
              "PostgreSQL",
              "Dapper",
              "EF Core",
              "CQRS",
              "MediatR",
              "JWT Auth",
              "Clean Architecture",
              "RAG",
              "Git",
            ].map((tag) => (
              <span key={tag} className="about-tag">{tag}</span>
            ))}
          </motion.div>

          {/* Actions */}
          <motion.div className="about-actions" initial="hidden" whileInView="show" viewport={viewport} variants={fadeUp}>
            <a href="/athilauv_CV.pdf" download className="btn-primary">
              Download CV <span>↗</span>
            </a>
            <a href="#contact" className="btn-secondary">
              Let's talk
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
