// components/About.tsx
import { type FC } from "react";

const About: FC = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-grid reveal">

        {/* Left — Big number + stats */}
        <div className="about-left">
          <div className="about-big-text">BCA</div>
          <div className="about-stats">
            <div className="about-stat">
              <strong>1+</strong>
              <span>Year Exp.</span>
            </div>
            <div className="about-stat">
              <strong>2+</strong>
              <span>Projects</span>
            </div>
            <div className="about-stat">
              <strong>10+</strong>
              <span>Technologies</span>
            </div>
          </div>
        </div>

        {/* Right — Text */}
        <div className="about-right">
          <p className="section-label">Who I Am</p>
          <h2 className="section-title" style={{ marginBottom: "2rem" }}>ABOUT<br />ME.</h2>
          <p className="about-text">
            I'm a <strong>Frontend Developer</strong> from Kozhikode, Kerala
            with a BCA from Kannur University. During my internship at{" "}
            <strong>Bridgeon Solutions LLP</strong>, I built production-grade
            React.js applications using Tailwind CSS, REST APIs, and Agile workflows.
          </p>
          <p className="about-text">
            I'm passionate about <strong>performance, clean architecture</strong>,
            and crafting interfaces that users actually enjoy. I thrive in
            collaborative environments and love turning complex problems into
            simple, beautiful solutions.
          </p>

          {/* Tags */}
          <div className="about-tags">
            {["React.js", "Tailwind CSS", "TypeScript", "REST APIs", "Agile", "Git"].map((tag) => (
              <span key={tag} className="about-tag">{tag}</span>
            ))}
          </div>

          <div className="about-actions">
            <a href="/portfolio/public/athilauv_CV.pdf" download className="btn-main">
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