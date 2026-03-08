// // components/Journey.tsx
// import { type FC } from "react";

// const journeyData = [
//   {
//     year: "2022",
//     side: "left" as const,
//     items: [
//       {
//         title: "Started BCA",
//         subtitle: "Kannur University",
//         desc: "Began Bachelor of Computer Applications. Dived into DSA, OOP, Web Technologies, and Software Engineering fundamentals.",
//       },
//     ],
//   },
//   {
//   year: "2023",
//   side: "right" as const,
//   items: [
//     {
//       title: "Industrial Visit — Spectrum Softtech Solutions",
//       subtitle: "Kerala",
//       desc: "Participated in a curriculum-based industrial visit to Spectrum Softtech Solutions, the first private-sector IT park in Kerala, gaining exposure to real-world IT environments and development workflows.",
//       certificate: "/Spectrum_iv.pdf"
//     },
//   ],
// },
//   {
//     year: "2024",
//     side: "left" as const,
//     items: [
//       {
//         title: "Fit Coach",
//         subtitle: "Academic Project",
//         desc: "Built a cross-platform fitness club management system with Python, Flutter, and MySQL. Integrated ML meal recommendation engine.",
//         github: "https://github.com/yourusername/spendwise"
//       },
//     ],
//   },
//   {
//     year: "2025",
//     side: "right" as const,
//     items: [
//       {
//         title: "Graduated BCA",
//         subtitle: "Kannur University",
//         desc: "Successfully completed Bachelor of Computer Applications with strong foundation in problem solving, web tech, and version control.",
//       },
//       {
//         title: "Frontend Developer Intern",
//         subtitle: "Bridgeon Solutions LLP",
//         desc: "Built responsive React.js UIs with Tailwind CSS. Integrated REST APIs, implemented Context API, and worked in Agile workflow.",
//       },
//       {
//         title: "Maison Bean",
//         subtitle: "E-Commerce Platform",
//         desc: "Developed mobile-first coffee shop e-commerce app with RBAC auth, drink customization, real-time pricing, and admin analytics.",
//         github: "https://github.com/yourusername/spendwise",
//       demo: "https://spendwise.vercel.app"
//       },
//     ],
//   },
//   {
//   year: "2026",
//   side: "left" as const,
//   items: [
//     {
//       title: "SpendWise",
//       subtitle: "Expense Tracker",
//       desc: "SpendWise is a Next.js expense tracker with a dark glassmorphism UI, featuring real-time categorization, color-coded Material Symbols icons, and date-grouped entries. Built with TypeScript for type safety, it delivers a polished, production-ready experience with thoughtful UX details like smart date labels and confirmation-guarded deletions.",
//       github: "https://github.com/yourusername/spendwise",
//       demo: "https://spendwise.vercel.app"
//     },
//   ],
// },
//   {
//     year: "Present",
//     side: "right" as const,
//     items: [
//       {
//         title: "Open to Opportunities",
//         subtitle: "Full-time Frontend Roles",
//         desc: "Actively seeking full-time frontend developer roles. Focused on React.js, TypeScript, and building impactful web applications.",
//       },
//     ],
//   },
// ];

// const Journey: FC = () => {
//   return (
//     <section id="journey" className="journey-section">

//       {/* Header */}
//       <div className="journey-header reveal">
//         <p className="section-label">How I got here</p>
//         <h2 className="section-title">MY <span>JOURNEY</span></h2>
//       </div>

//       {/* Timeline */}
//       <div className="journey-timeline">

//         {/* Center line */}
//         <div className="journey-center-line" />

//         {journeyData.map((block, bi) => (
//           <div key={bi} className={`journey-block journey-block--${block.side}`}>

//             {/* Year badge */}
//             <div className="journey-year-wrap">
//               <div className="journey-year-dot" />
//               <span className="journey-year">{block.year}</span>
//             </div>

//             {/* Cards */}
//             <div className="journey-cards">
//               {block.items.map((item, ii) => (
//                 <div key={ii} className="journey-card reveal">
//                   <div className="journey-card-top">
//                     <h3 className="journey-card-title">{item.title}</h3>
//                     <span className="journey-card-sub">{item.subtitle}</span>
//                   </div>
//                   <p className="journey-card-desc">{item.desc}</p>
//                   <div className="journey-card-line" />
//                 </div>
//               ))}
//             </div>

//           </div>
//         ))}

//       </div>
//     </section>
//   );
// };

// export default Journey;



import { type FC } from "react";
import { FaGithub, FaExternalLinkAlt, FaFilePdf } from "react-icons/fa";
// import "./Journey.css";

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
  side: "left" | "right";
  items: JourneyItem[];
}

const journeyData: JourneyBlock[] = [
  {
    year: "2022",
    side: "left",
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
    side: "right",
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
    side: "left",
    items: [
      {
        title: "Fit Coach",
        subtitle: "Academic Project",
        desc: "Built a cross-platform fitness club management system with Python, Flutter, and MySQL. Integrated ML meal recommendation engine.",
        github: "https://github.com/yourusername/fit-coach",
      },
    ],
  },
  {
    year: "2025",
    side: "right",
    items: [
      {
        title: "Graduated BCA",
        subtitle: "Kannur University",
        desc: "Successfully completed Bachelor of Computer Applications with strong foundation in problem solving, web tech, and version control.",
      },
      {
        title: "Frontend Developer Intern",
        subtitle: "Bridgeon Solutions LLP",
        desc: "Built responsive React.js UIs with Tailwind CSS. Integrated REST APIs, Context API, and worked in Agile workflow.",
      },
      {
        title: "Maison Bean",
        subtitle: "E-Commerce Platform",
        desc: "Mobile-first coffee shop e-commerce app with RBAC auth, drink customization, real-time pricing, and admin analytics.",
        github: "https://github.com/yourusername/maison-bean",
        demo: "https://maisonbean.vercel.app",
      },
    ],
  },
  {
    year: "2026",
    side: "left",
    items: [
      {
        title: "SpendWise",
        subtitle: "Expense Tracker",
        desc: "Next.js expense tracker with dark glassmorphism UI, real-time categorization, Material Symbols icons, and date-grouped entries.",
        github: "https://github.com/yourusername/spendwise",
        demo: "spend-wise-qrmgl3vq0-athila-uvs-projects.vercel.app",
      },
    ],
  },
  {
    year: "Now",
    side: "right",
    items: [
      {
        title: "Open to Opportunities",
        subtitle: "Full-time Frontend Roles",
        desc: "Actively seeking full-time frontend developer roles. Focused on React.js, TypeScript, and impactful web applications.",
      },
    ],
  },
];

const Journey: FC = () => (
  <section id="journey" className="journey">
    <div className="journey__glow" aria-hidden />
    <div className="journey__grid" aria-hidden />

    <div className="journey__header">
      <p className="journey__label">How I got here</p>
      <h2 className="journey__title">
        MY <span className="journey__title--outline">JOURNEY</span>
      </h2>
    </div>

    <div className="journey__timeline">
      <div className="journey__line" aria-hidden />

      {journeyData.map((block, bi) => (
        <div
          key={block.year}
          className={`journey__block journey__block--${block.side}`}
        >
          <div className="journey__node">
            <div className="journey__dot" />
            <div className="journey__dot-ping" />
          </div>

          <div className="journey__year-wrap">
            <span className="journey__year">{block.year}</span>
          </div>

          <div className="journey__cards">
            {block.items.map((item, ii) => (
              <div
                key={item.title}
                className="journey__card"
                style={{ animationDelay: `${bi * 120 + ii * 80}ms` }}
              >
                <div className="journey__card-bar" />
                <div className="journey__card-body">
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
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Journey;