// // components/Hero.tsx
// import { type FC, useState, useEffect } from "react";

// const roles: string[] = [
//   "Frontend Developer",
//   "React.js Specialist",
//   "Tailwind CSS Expert",
//   "UI/UX Enthusiast",
// ];

// const Hero: FC = () => {
//   const [currentRole, setCurrentRole] = useState<number>(0);
//   const [displayed, setDisplayed] = useState<string>("");
//   const [isDeleting, setIsDeleting] = useState<boolean>(false);

//   useEffect(() => {
//     const fullText = roles[currentRole];
//     let timeout: ReturnType<typeof setTimeout>;

//     if (!isDeleting && displayed.length < fullText.length) {
//       timeout = setTimeout(() => setDisplayed(fullText.slice(0, displayed.length + 1)), 90);
//     } else if (!isDeleting && displayed.length === fullText.length) {
//       timeout = setTimeout(() => setIsDeleting(true), 2000);
//     } else if (isDeleting && displayed.length > 0) {
//       timeout = setTimeout(() => setDisplayed(fullText.slice(0, displayed.length - 1)), 45);
//     } else {
//       setIsDeleting(false);
//       setCurrentRole((prev) => (prev + 1) % roles.length);
//     }

//     return () => clearTimeout(timeout);
//   }, [displayed, isDeleting, currentRole]);

//   return (
//     <section id="hero" className="hero">

//       {/* Background decorations */}
//       <div className="hero-bg-text">FRONTEND</div>
//       <div className="hero-orb" />

//       {/* Top left info */}
//       <div className="hero-top">
//         <span>Based in Kozhikode, Kerala</span>
//         <strong>BCA Graduate — Kannur University</strong>
//       </div>

//       {/* Top right status */}
//       <div className="hero-status">
//         <div className="status-dot" />
//         <span>Available for work</span>
//       </div>

//       {/* Eyebrow */}
//       <p className="hero-eyebrow">Frontend Developer — React.js Specialist</p>

//       {/* Main title */}
//       <h1 className="hero-title">
//         <span className="hero-title-line">BUILDING</span>
//         <span className="hero-title-line hero-title-line--accent">DIGITAL</span>
//         <span className="hero-title-line">EXPERIENCES</span>
//       </h1>

//       {/* Bottom row */}
//       <div className="hero-bottom">
//         <div className="hero-bottom-left">
//           <p className="hero-desc">
//             <strong>BCA Graduate</strong> with hands-on experience in React.js,
//             Tailwind CSS, and REST APIs. Crafting fast, responsive, and
//             user-focused web applications.
//           </p>
//           <div className="hero-typing-row">
//             <span className="hero-typing-label">Currently into →</span>
//             <span className="hero-typing-text">
//               {displayed}
//               <span className="hero-cursor">|</span>
//             </span>
//           </div>
//         </div>

//         <div className="hero-cta">
//           <a href="#projects" className="btn-main">
//             View My Work <span className="arrow">↗</span>
//           </a>
//           <a href="#contact" className="btn-ghost">Let's Talk</a>
//         </div>
//       </div>

//       {/* Stats row */}
//       <div className="hero-stats">
//         <div className="hero-stat">
//           <strong>1+</strong>
//           <span>Year Exp.</span>
//         </div>
//         <div className="hero-divider" />
//         <div className="hero-stat">
//           <strong>2+</strong>
//           <span>Projects Built</span>
//         </div>
//         <div className="hero-divider" />
//         <div className="hero-stat">
//           <strong>10+</strong>
//           <span>Technologies</span>
//         </div>
//         <div className="hero-divider" />
//         <div className="hero-stat">
//           <strong>BCA</strong>
//           <span>Kannur University</span>
//         </div>
//       </div>

//       {/* Scroll indicator */}
//       <div className="scroll-indicator">
//         <span>Scroll</span>
//         <div className="scroll-line" />
//       </div>

//     </section>
//   );
// };

// export default Hero;



// components/Hero.tsx
import { type FC, useState, useEffect } from "react";

const roles: string[] = [
  "Frontend Developer",
  "React.js Specialist",
  "Tailwind CSS Expert",
  "UI/UX Enthusiast",
];

const Hero: FC = () => {
  const [currentRole, setCurrentRole] = useState<number>(0);
  const [displayed, setDisplayed] = useState<string>("");
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useEffect(() => {
    const fullText = roles[currentRole];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < fullText.length) {
      timeout = setTimeout(() => setDisplayed(fullText.slice(0, displayed.length + 1)), 90);
    } else if (!isDeleting && displayed.length === fullText.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(fullText.slice(0, displayed.length - 1)), 45);
    } else {
      setIsDeleting(false);
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, currentRole]);

  return (
    <section id="hero" className="hero">

      {/* Subtle background — no orb, just grid */}
      <div className="hero-bg-grid" />

      {/* Main content — all in normal flow, no absolute positioning */}
      <div className="hero-inner">

       {/* Eyebrow + Status in same row */}
<div className="hero-eyebrow-row">
  <p className="hero-eyebrow">Frontend Developer — React.js Specialist</p>
  <div className="hero-meta-right">
    <div className="status-dot" />
    <span>Available for work</span>
  </div>
</div>
        {/* Big title */}
        <h1 className="hero-title">
          <span className="hero-title-line">BUILDING</span>
          <span className="hero-title-line hero-title-line--accent">DIGITAL</span>
          <span className="hero-title-line">EXPERIENCES</span>
        </h1>

        {/* Bottom row */}
        <div className="hero-bottom">
          <div className="hero-bottom-left">
            <p className="hero-desc">
              <strong>BCA Graduate</strong> with hands-on experience in React.js,
              Tailwind CSS, and REST APIs. Crafting fast, responsive, and
              user-focused web applications.
            </p>
            <div className="hero-typing-row">
              <span className="hero-typing-label">Currently into →</span>
              <span className="hero-typing-text">
                {displayed}
                <span className="hero-cursor">|</span>
              </span>
            </div>
          </div>

          <div className="hero-cta">
            <a href="#projects" className="btn-main">
              View My Work <span className="arrow">↗</span>
            </a>
            <a href="#contact" className="btn-ghost">Let's Talk</a>
          </div>
        </div>

        {/* Stats */}
        <div className="hero-stats">
          <div className="hero-stat">
            <strong>1+</strong>
            <span>Year Exp.</span>
          </div>
          <div className="hero-divider" />
          <div className="hero-stat">
            <strong>2+</strong>
            <span>Projects Built</span>
          </div>
          <div className="hero-divider" />
          <div className="hero-stat">
            <strong>10+</strong>
            <span>Technologies</span>
          </div>
          <div className="hero-divider" />
          <div className="hero-stat">
            <strong>BCA</strong>
            <span>Kannur University</span>
          </div>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>

    </section>
  );
};

export default Hero;