import { type FC } from "react";
import { FaGithub, FaExternalLinkAlt, FaFilePdf } from "react-icons/fa";
import { motion } from "framer-motion";

interface JourneyItem {
  title: string;
  subtitle: string;
  desc: string;
  github?: string;
  demo?: string;
  certificate?: string;
}

interface JourneyBlock {
  year: string;
  items: JourneyItem[];
}

const journeyData: JourneyBlock[] = [
  {
    year: "2022",
    items: [
      {
        title: "Started BCA",
        subtitle: "Kannur University",
        desc: "Began Bachelor of Computer Applications. Dived into DSA, OOP, Web Technologies, and Software Engineering fundamentals.",
      },
    ],
  },
  {
    year: "2023",
    items: [
      {
        title: "Industrial Visit — Spectrum Softtech Solutions",
        subtitle: "Kerala",
        desc: "Participated in a curriculum-based industrial visit to Spectrum Softtech Solutions, the first private-sector IT park in Kerala.",
        certificate: "/Spectrum_iv.pdf",
      },
    ],
  },
  {
    year: "2024",
    items: [
      {
        title: "Fit Coach",
        subtitle: "Academic Project",
        desc: "Built a cross-platform fitness club management system with Python, Flutter, and MySQL. Integrated ML meal recommendation engine.",
        github: "https://github.com/athilauv/fitcoach",
      },
    ],
  },
  {
    year: "2025",
    items: [
      {
        title: "Graduated BCA",
        subtitle: "Kannur University",
        desc: "Successfully completed Bachelor of Computer Applications with strong foundation in problem solving, web tech, and version control.",
      },
      {
        title: ".NET Developer",
        subtitle: "Bridgeon Solutions LLP",
        desc: "Built and maintained ASP.NET Core applications, developed RESTful APIs, worked with SQLServer and Entity Framework Core, and collaborated in Agile teams.",
      },
      {
        title: "Maison Bean",
        subtitle: "Enterprise Coffee Shop Management System",
        desc: "Engineered a full-stack application with ASP.NET Core, SQLServer, and Clean Architecture. Features include JWT-based authentication, role-based authorization, product customization, order management, caching, and analytics dashboards for administrators.",
        github: "https://github.com/athilauv/Maison_Bean_updated",
      },
    ],
  },
  {
    year: "2026",
    items: [
      {
        title: "SpendWise",
        subtitle: "Expense Tracker",
        desc: "Next.js expense tracker with dark glassmorphism UI, real-time categorization, Material Symbols icons, and date-grouped entries.",
        github: "https://github.com/athilauv/SpendWise",
      },
    ],
  },
  {
    year: "2026",
    items: [
      {
        title: "TechLoop",
        subtitle: "Developer Learning Platform",
        desc: "A developer learning platform for coding practice, technology contributions, and programming discussions, built with React, TypeScript, .NET, Dapper, and PostgreSQL.",
        github: "https://github.com/athilauv/TechLoop",
      },
    ],
  },
  {
    year: "Now",
    items: [
      {
        title: "Open to Opportunities",
        subtitle: "Full-Stack .NET Developer Roles",
        desc: "Actively seeking full-time .NET developer roles. Focused on ASP.NET Core, C#, SQLServer, and building scalable, high-performance web applications.",
      },
    ],
  },
];

const Journey: FC = () => (
  <section id="journey" className="journey">
    <motion.div
      className="journey__header"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <p className="journey__label">How I got here</p>
      <h2 className="journey__title">
        My <span className="journey__title--outline">journey</span>
      </h2>
    </motion.div>

    <div className="journey__timeline">
      <div className="journey__line" aria-hidden />

      {journeyData.map((block) => (
        <div key={block.year} className="journey__block">
          <div className="journey__node">
            <div className="journey__dot" />
          </div>

          <div className="journey__year-wrap">
            <span className="journey__year">{block.year}</span>
          </div>

          <div className="journey__cards">
            {block.items.map((item) => (
              <motion.div
                key={item.title}
                className="journey__card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="journey__card-sub">{item.subtitle}</span>
                <h3 className="journey__card-title">{item.title}</h3>
                <p className="journey__card-desc">{item.desc}</p>

                {(item.github || item.demo || item.certificate) && (
                  <div className="journey__card-links">
                    {item.github && (
                      <a href={item.github} target="_blank" rel="noopener noreferrer" className="journey__link">
                        <FaGithub /> GitHub
                      </a>
                    )}
                    {item.demo && (
                      <a href={item.demo} target="_blank" rel="noopener noreferrer" className="journey__link">
                        <FaExternalLinkAlt /> Live Demo
                      </a>
                    )}
                    {item.certificate && (
                      <a href={item.certificate} download className="journey__link">
                        <FaFilePdf /> Certificate
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Journey;
