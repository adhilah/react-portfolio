//=====================================================================================================================
import { type FC, useState, useEffect } from 'react';

const roles: string[] = [
  ".NET Developer",
  "ASP.NET Core Developer",
  "Full Stack Developer",
  "Backend Engineer",
  "Problem Solver",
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
    <section className="hero">

      {/* Background */}
      <div className="hero-bg" />

      <div className="hero-content">

        {/* Profile */}
        <div className="profile-wrapper">
          <div className="profile-ring" />
          <div className="profile-circle">
            <img
              src="/athila.jpg"
              alt="Adil"
              className="profile-img"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            <div className="profile-fallback">AD</div>
          </div>
          {/* Online badge */}
          {/* <div className="profile-badge">
            <div className="status-dot" />
            <span>Available</span>
          </div> */}
        </div>

        {/* Greeting */}
        <p className="greeting">Hi, I'm</p>

        {/* Name */}
        <h1 className="name">Athila</h1>

        {/* Typing role */}
        <p className="typing-role">
          {displayed}
          <span className="cursor">|</span>
        </p>

        {/* Description */}
        <p className="description">
  .NET Developer • ASP.NET Core • C# • SQL Server • React.js • Clean Architecture • CQRS • Building secure and scalable enterprise applications
</p>

        {/* CTA */}
        <div className="cta-group">
          <a href="#projects" className="cta-primary">
            View Projects <span>↗</span>
          </a>
          <a href="/Athila_UV_Resume.pdf" download className="cta-secondary">
            Download Resume
          </a>
        </div>

        {/* Social icons */}
        <div className="social-icons">
          <a href="https://github.com/adhilah" target="_blank" rel="noopener noreferrer" className="social-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/athilauv/" target="_blank" rel="noopener noreferrer" className="social-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
          <a href="mailto:athilauv@gmail.com" className="social-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Hero;