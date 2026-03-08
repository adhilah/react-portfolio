// components/Skills.tsx
import { type FC, useEffect, useRef, useState } from "react";

const skillCategories = [
  {
    number: "01",
    category: "Frontend",
    skills: ["React.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3", "Context API", "Responsive Design"],
  },
  {
    number: "02",
    category: "Backend & DB",
    skills: ["Python", "Django", "MySQL", "REST APIs", "Flutter", "JSON Server"],
  },
  {
    number: "03",
    category: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Dart", "SQL", "C", "C++"],
  },
  {
    number: "04",
    category: "Tools",
    skills: ["Git", "GitHub", "VS Code", "npm", "Chrome DevTools", "Linux", "Agile"],
  },
];

const Skills: FC = () => {
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState<number>(0);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const sticky = stickyRef.current;
      const track = trackRef.current;
      if (!sticky || !track) return;

      const rect = sticky.getBoundingClientRect();
      const totalScroll = sticky.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / totalScroll));

      setProgress(p * 100);

      // Translate track horizontally
      const trackWidth = track.scrollWidth - window.innerWidth;
      track.style.transform = `translateX(-${p * trackWidth}px)`;

      // Active panel index
      const index = Math.min(
        skillCategories.length - 1,
        Math.floor(p * skillCategories.length)
      );
      setActiveIndex(index);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="skills-sticky-container" ref={stickyRef}>
      <div className="skills-sticky-inner">

        {/* Section header */}
        <div className="skills-header">
          <p className="section-label">What I Know</p>
          <h2 className="section-title">SKILLS</h2>
        </div>

        {/* Progress line */}
        <div className="skills-progress-wrapper">

          {/* Track dots */}
          <div className="skills-progress-dots">
            {skillCategories.map((cat, i) => (
              <div
                key={cat.category}
                className={`skills-progress-dot-group ${i <= activeIndex ? "active" : ""}`}
              >
                <div className="skills-progress-dot" />
                <span className="skills-progress-dot-label">{cat.category}</span>
              </div>
            ))}
          </div>

          {/* The line */}
          <div className="skills-progress-line-bg">
            <div
              className="skills-progress-line-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

        </div>

        {/* Horizontal sliding track */}
        <div className="skills-track-wrapper">
          <div className="skills-track" ref={trackRef}>
            {skillCategories.map((cat, i) => (
              <div
                key={cat.category}
                className={`skills-panel ${i === activeIndex ? "skills-panel--active" : ""}`}
              >
                <div className="skills-panel-inner">

                  {/* Number + category */}
                  <div className="skills-panel-header">
                    <span className="skills-panel-num">{cat.number}</span>
                    <h3 className="skills-panel-title">{cat.category}</h3>
                  </div>

                  {/* Divider */}
                  <div className="skills-panel-divider" />

                  {/* Skills grid */}
                  <div className="skills-panel-grid">
                    {cat.skills.map((skill, si) => (
                      <div
                        key={skill}
                        className="skills-panel-item"
                        style={{ animationDelay: `${si * 0.06}s` }}
                      >
                        <span className="skills-panel-item-dot">▹</span>
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>

                  {/* Count */}
                  <div className="skills-panel-footer">
                    <span>{cat.skills.length} technologies</span>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div className="skills-scroll-hint">
          <span>Scroll to explore</span>
          <div className="skills-scroll-arrow">↓</div>
        </div>

      </div>
    </div>
  );
};

export default Skills;