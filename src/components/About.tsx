// components/About.tsx
import { type FC } from "react";

const About: FC = () => {
  return (
    <section id="about" className="about-section py-20 md:py-32 bg-[#0a0a0a]">

      {/* Header */}
      <div className="about-header text-center mb-16 md:mb-24 animate-fade-in-down">
        <p className="about-eyebrow text-cyan-400/80 text-sm md:text-base font-medium tracking-widest uppercase mb-3">
          Who I Am
        </p>

        <div className="about-header-row flex items-center justify-center gap-6 flex-wrap">
          <h2 className="about-title text-5xl md:text-7xl font-black tracking-tight text-white">
            ABOUT ME
          </h2>

          <span className="about-header-badge bg-cyan-500/20 text-cyan-400 text-sm md:text-base px-5 py-2 rounded-full border border-cyan-500/40">
            Based in Abu Dhabi, UAE
          </span>
        </div>

        <div className="about-header-line w-24 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mx-auto mt-6" />
      </div>

      {/* Main Grid */}
      <div className="about-grid grid md:grid-cols-2 gap-12 lg:gap-20 max-w-7xl mx-auto px-6">

        {/* Left */}
        <div className="about-left animate-scale-up">
          <div className="about-img-wrapper relative group rounded-3xl overflow-hidden shadow-2xl shadow-cyan-900/40 border-2 border-cyan-500/20 transition-all duration-700 hover:border-cyan-400/50">

            <img
              src="/athila.jpg"
              alt="Athila UV"
              className="about-img w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />

            <div className="about-img-overlay absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Availability */}
            <div className="about-img-tag absolute bottom-6 left-6 bg-black/70 backdrop-blur-md px-5 py-2 rounded-full border border-cyan-500/40 flex items-center gap-3 animate-slide-in-left">
              <div className="status-dot w-3 h-3 rounded-full bg-green-400 shadow-lg shadow-green-500/50 animate-pulse" />
              <span className="text-sm font-medium text-cyan-200">
                Available for Full-Time Roles
              </span>
            </div>

          </div>
        </div>

        {/* Right */}
        <div className="about-right space-y-8 md:space-y-10">

          {/* Main Quote */}
          <p className="about-quote text-3xl md:text-5xl font-bold leading-tight text-white animate-fade-in-right animation-delay-200">
  I build{" "}
  <span className="about-quote-accent text-cyan-400">
    secure, scalable
  </span>{" "}
  backend systems and enterprise-grade APIs with .NET.
</p>

          {/* Paragraph 1 */}
          <p className="about-text text-lg md:text-xl text-gray-300 leading-relaxed animate-fade-in-right animation-delay-400">
  I'm a{" "}
  <strong className="text-white">.NET Developer</strong>
  specializing in ASP.NET Core, C#, SQL Server, and modern API development.
  Currently working as a{" "}
  <strong className="text-white">.NET Developer Intern</strong>
  at Bridgeon Solutions LLP, where I design and develop secure REST APIs,
  optimize database performance, and contribute to production-grade business applications.
</p>

          {/* Paragraph 2 */}
          <p className="about-text text-lg md:text-xl text-gray-300 leading-relaxed animate-fade-in-right animation-delay-600">
  My expertise includes{" "}
  <strong className="text-white">
    Clean Architecture, CQRS, MediatR, Entity Framework Core,
    JWT Authentication, and SQL Server
  </strong>.
  I enjoy solving complex backend challenges, designing maintainable systems,
  and building AI-powered solutions using RAG Architecture, Semantic Search,
  and Prompt Engineering while following SOLID principles and Agile practices.
</p>

          {/* Stats */}
          <div className="about-stats flex flex-wrap justify-center md:justify-start gap-8 md:gap-12 animate-fade-in-up animation-delay-800">

            <div className="about-stat text-center animate-scale-up animation-delay-800">
              <strong className="block text-4xl md:text-5xl font-black text-cyan-400">
                10+
              </strong>
              <span className="text-sm md:text-base text-gray-400 uppercase tracking-wider">
                API Endpoints
              </span>
            </div>

            <div className="about-stat-divider w-px h-12 bg-cyan-500/30 self-center hidden md:block" />

            <div className="about-stat text-center animate-scale-up animation-delay-1000">
              <strong className="block text-4xl md:text-5xl font-black text-cyan-400">
                15+
              </strong>
              <span className="text-sm md:text-base text-gray-400 uppercase tracking-wider">
                Bugs Fixed
              </span>
            </div>

            <div className="about-stat-divider w-px h-12 bg-cyan-500/30 self-center hidden md:block" />

            <div className="about-stat text-center animate-scale-up animation-delay-1200">
              <strong className="block text-4xl md:text-5xl font-black text-cyan-400">
                25%
              </strong>
              <span className="text-sm md:text-base text-gray-400 uppercase tracking-wider">
                Query Optimization
              </span>
            </div>

          </div>

          {/* Tags */}
          <div className="about-tags flex flex-wrap justify-center md:justify-start gap-3 animate-slide-in-left animation-delay-1000">
            {[
              "ASP.NET Core",
              "C#",
              "React.js",
              "SQL Server",
              "CQRS",
              "MediatR",
              "JWT Auth",
              "Clean Architecture",
              "RAG",
              "Git",
            ].map((tag, i) => (
              <span
                key={tag}
                className="about-tag px-5 py-2 bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 rounded-full text-sm font-medium animate-fade-in"
                style={{ animationDelay: `${1200 + i * 150}ms` }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="about-actions flex flex-col sm:flex-row gap-6 justify-center md:justify-start pt-8 animate-bounce-in animation-delay-1400">

            <a
              href="/athilauv_CV.pdf"
              download
              className="btn-main px-8 py-4 bg-cyan-500 text-black font-bold rounded-full text-lg hover:bg-cyan-400 hover:shadow-xl hover:shadow-cyan-500/40 transition-all duration-300 flex items-center gap-2 group"
            >
              Download CV
              <span className="arrow group-hover:translate-x-1 transition-transform">
                ↗
              </span>
            </a>

            <a
              href="#contact"
              className="btn-ghost px-8 py-4 border-2 border-cyan-500/70 text-cyan-400 font-bold rounded-full text-lg hover:bg-cyan-500/10 hover:border-cyan-300 transition-all duration-300"
            >
              Let's Talk
            </a>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;