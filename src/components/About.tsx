// components/About.tsx
import { type FC } from "react";

const About: FC = () => {
  return (
    <section id="about" className="about-section">

      {/* Header */}
      <div className="about-header reveal">
        <p className="about-eyebrow">Who I Am</p>
        <div className="about-header-row">
          <h2 className="about-title">ABOUT ME</h2>
          <span className="about-header-badge">Based in Kerala, IN</span>
        </div>
        <div className="about-header-line" />
      </div>

      {/* Main grid */}
      <div className="about-grid reveal">

        {/* Left — image */}
        <div className="about-left">
          <div className="about-img-wrapper">
            <img
              src="/public/athila.jpg"
              alt="Profile"
              className="about-img"
            />
            <div className="about-img-overlay" />

            {/* Floating tag */}
            <div className="about-img-tag">
              <div className="status-dot" />
              <span>Available for work</span>
            </div>
          </div>
        </div>

        {/* Right — content */}
        <div className="about-right">

          {/* Big quote line */}
          <p className="about-quote">
            I turn ideas into <span className="about-quote-accent">fast,
            beautiful</span> web experiences.
          </p>

          <p className="about-text">
            I'm a <strong>Frontend Developer</strong> from Kozhikode, Kerala
            with a BCA from Kannur University. During my internship at{" "}
            <strong>Bridgeon Solutions LLP</strong>, I built production-grade
            React.js applications using Tailwind CSS, REST APIs, and Agile
            workflows.
          </p>
          <p className="about-text">
            I'm passionate about <strong>performance, clean architecture</strong>,
            and crafting interfaces that users actually enjoy. I thrive in
            collaborative environments and love turning complex problems into
            simple, beautiful solutions.
          </p>

          {/* Stats row */}
          <div className="about-stats">
            <div className="about-stat">
              <strong>1+</strong>
              <span>Year Exp.</span>
            </div>
            <div className="about-stat-divider" />
            <div className="about-stat">
              <strong>2+</strong>
              <span>Projects</span>
            </div>
            <div className="about-stat-divider" />
            <div className="about-stat">
              <strong>10+</strong>
              <span>Technologies</span>
            </div>
          </div>

          {/* Tags */}
          <div className="about-tags">
            {["React.js", "Tailwind CSS", "TypeScript", "REST APIs", "Agile", "Git"].map((tag) => (
              <span key={tag} className="about-tag">{tag}</span>
            ))}
          </div>

          {/* Actions */}
          <div className="about-actions">
            <a href="public/athilauv_CV.pdf" download className="btn-main">
              Download CV <span className="arrow">↗</span>
            </a>
            <a href="#contact" className="btn-ghost">Let's Talk</a>
          </div>

        </div>
      </div>

    </section>
  );
};

export default About;