// components/Skills.tsx
import { type FC, useRef } from "react";

const skillCategories = [
  {
    category: "Frontend",
    number: "01",
    skills: ["React.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3", "Context API", "Responsive Design"],
    direction: "left" as const,
  },
  {
    category: "Backend & DB",
    number: "02",
    skills: ["Python", "Django", "MySQL", "REST APIs", "Flutter", "Node.js"],
    direction: "right" as const,
  },
  {
    category: "Languages",
    number: "03",
    skills: ["JavaScript", "TypeScript", "Python", "Dart", "SQL", "C", "C++"],
    direction: "left" as const,
  },
  {
    category: "Tools",
    number: "04",
    skills: ["Git", "GitHub", "VS Code", "npm", "Chrome DevTools", "Linux", "Agile"],
    direction: "right" as const,
  },
];

const Skills: FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section id="skills" className="skills-section" ref={sectionRef}>

      {/* Header */}
      <div className="section-header reveal">
        <div>
          <p className="section-label">What I Know</p>
          <h2 className="section-title">SKILLS</h2>
        </div>
        <span className="section-count">
          {skillCategories.reduce((acc, c) => acc + c.skills.length, 0)}+ Technologies
        </span>
      </div>

      {/* Marquee rows */}
      <div className="skills-marquee-wrapper reveal">
        {skillCategories.map((cat) => (
          <div key={cat.category} className="skills-marquee-row">

            {/* Row label */}
            <div className="skills-marquee-label">
              <span className="skills-marquee-num">{cat.number}</span>
              <span className="skills-marquee-cat">{cat.category}</span>
            </div>

            {/* Scrolling track */}
            <div className="skills-marquee-track-wrapper">
              <div className={`skills-marquee-track skills-marquee-track--${cat.direction}`}>
                {/* Duplicate for seamless loop */}
                {[...cat.skills, ...cat.skills, ...cat.skills].map((skill, i) => (
                  <span key={`${skill}-${i}`} className="skills-marquee-item">
                    {skill}
                    <span className="skills-marquee-dot">✦</span>
                  </span>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Bottom stat strip */}
      <div className="skills-stat-strip reveal">
        <div className="skills-stat-item">
          <strong>4</strong>
          <span>Categories</span>
        </div>
        <div className="skills-stat-divider" />
        <div className="skills-stat-item">
          <strong>{skillCategories.reduce((acc, c) => acc + c.skills.length, 0)}+</strong>
          <span>Technologies</span>
        </div>
        <div className="skills-stat-divider" />
        <div className="skills-stat-item">
          <strong>1+</strong>
          <span>Year Using Them</span>
        </div>
        <div className="skills-stat-divider" />
        <div className="skills-stat-item">
          <strong>2+</strong>
          <span>Projects Built</span>
        </div>
      </div>

    </section>
  );
};

export default Skills;