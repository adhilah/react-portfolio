// components/Skills.tsx
import { type FC, useRef } from "react";

const skillCategories = [
  {
    category: "Frontend",
    number: "01",
    desc: "Building fast, responsive UIs",
    skills: ["React.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3", "Context API", "Responsive Design"],
  },
  {
    category: "Backend & DB",
    number: "02",
    desc: "Server-side logic & data management",
    skills: ["Python", "Django", "MySQL", "REST APIs", "Flutter", "Node.js"],
  },
  {
    category: "Languages",
    number: "03",
    desc: "Core languages I write daily",
    skills: ["JavaScript", "TypeScript", "Python", "Dart", "SQL", "C", "C++"],
  },
  {
    category: "Tools",
    number: "04",
    desc: "Dev environment & workflow",
    skills: ["Git", "GitHub", "VS Code", "npm", "Chrome DevTools", "Linux", "Agile"],
  },
];

const Skills: FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const total = skillCategories.reduce((acc, c) => acc + c.skills.length, 0);

  return (
    <section id="skills" className="skills-section" ref={sectionRef}>

      {/* Header */}
      <div className="skills-header reveal">
        <div className="skills-header-left">
          <p className="skills-eyebrow">What I Know</p>
          <h2 className="skills-title">SKILLS</h2>
        </div>
        <p className="skills-header-desc">
          Technologies and tools I use to build modern, scalable web applications.
        </p>
      </div>

      {/* Grid */}
      <div className="skills-grid reveal">
        {skillCategories.map((cat) => (
          <div key={cat.category} className="skills-card">

            {/* Top row */}
            <div className="skills-card-top">
              <span className="skills-card-num">{cat.number}</span>
              <span className="skills-card-desc">{cat.desc}</span>
            </div>

            {/* Category name */}
            <h3 className="skills-card-cat">{cat.category}</h3>

            {/* Divider */}
            <div className="skills-card-line" />

            {/* Chips */}
            <div className="skills-card-chips">
              {cat.skills.map((skill) => (
                <span key={skill} className="skills-chip">{skill}</span>
              ))}
            </div>

          </div>
        ))}
      </div>

      {/* Stat strip */}
      <div className="skills-stat-strip reveal">
        <div className="skills-stat-item">
          <strong>4</strong>
          <span>Categories</span>
        </div>
        <div className="skills-stat-divider" />
        <div className="skills-stat-item">
          <strong>{total}+</strong>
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