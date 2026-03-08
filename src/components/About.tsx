// components/About.tsx
import { type FC } from "react";

const About: FC = () => {
  return (
    <section id="about" className="about-section py-20 md:py-32 bg-[#0a0a0a]">

      {/* Header – fade in from top */}
      <div className="about-header text-center mb-16 md:mb-24 animate-fade-in-down">
        <p className="about-eyebrow text-cyan-400/80 text-sm md:text-base font-medium tracking-widest uppercase mb-3">
          Who I Am
        </p>
        <div className="about-header-row flex items-center justify-center gap-6 flex-wrap">
          <h2 className="about-title text-5xl md:text-7xl font-black tracking-tight text-white">
            ABOUT ME
          </h2>
          <span className="about-header-badge bg-cyan-500/20 text-cyan-400 text-sm md:text-base px-5 py-2 rounded-full border border-cyan-500/40">
            Based in Kerala, IN
          </span>
        </div>
        <div className="about-header-line w-24 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mx-auto mt-6" />
      </div>

      {/* Main grid – stagger reveal */}
      <div className="about-grid grid md:grid-cols-2 gap-12 lg:gap-20 max-w-7xl mx-auto px-6">

        {/* Left — image with scale + glow reveal */}
        <div className="about-left animate-scale-up">
          <div className="about-img-wrapper relative group rounded-3xl overflow-hidden shadow-2xl shadow-cyan-900/40 border-2 border-cyan-500/20 transition-all duration-700 hover:border-cyan-400/50">
            <img
              src="/athila.jpg"
              alt="Profile"
              className="about-img w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="about-img-overlay absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Floating availability tag – slide in */}
            <div className="about-img-tag absolute bottom-6 left-6 bg-black/70 backdrop-blur-md px-5 py-2 rounded-full border border-cyan-500/40 flex items-center gap-3 animate-slide-in-left">
              <div className="status-dot w-3 h-3 rounded-full bg-green-400 shadow-lg shadow-green-500/50 animate-pulse" />
              <span className="text-sm font-medium text-cyan-200">Available for work</span>
            </div>
          </div>
        </div>

        {/* Right — content with staggered text reveal */}
        <div className="about-right space-y-8 md:space-y-10">

          {/* Big quote – fade in with delay */}
          <p className="about-quote text-3xl md:text-5xl font-bold leading-tight text-white animate-fade-in-right animation-delay-200">
            I turn ideas into <span className="about-quote-accent text-cyan-400">fast, beautiful</span> web experiences.
          </p>

          {/* Paragraphs – fade in one after another */}
          <p className="about-text text-lg md:text-xl text-gray-300 leading-relaxed animate-fade-in-right animation-delay-400">
            I'm a <strong className="text-white">Frontend Developer</strong> from Kozhikode, Kerala
            with a BCA from Kannur University. During my internship at{" "}
            <strong className="text-white">Bridgeon Solutions LLP</strong>, I built production-grade
            React.js applications using Tailwind CSS, REST APIs, and Agile workflows.
          </p>

          <p className="about-text text-lg md:text-xl text-gray-300 leading-relaxed animate-fade-in-right animation-delay-600">
            I'm passionate about <strong className="text-white">performance, clean architecture</strong>,
            and crafting interfaces that users actually enjoy. I thrive in collaborative environments
            and love turning complex problems into simple, beautiful solutions.
          </p>

          {/* Stats – scale up one by one */}
          <div className="about-stats flex flex-wrap justify-center md:justify-start gap-8 md:gap-12 animate-fade-in-up animation-delay-800">
            <div className="about-stat text-center animate-scale-up animation-delay-800">
              <strong className="block text-4xl md:text-5xl font-black text-cyan-400">1+</strong>
              <span className="text-sm md:text-base text-gray-400 uppercase tracking-wider">Year Exp.</span>
            </div>
            <div className="about-stat-divider w-px h-12 bg-cyan-500/30 self-center hidden md:block" />
            <div className="about-stat text-center animate-scale-up animation-delay-1000">
              <strong className="block text-4xl md:text-5xl font-black text-cyan-400">2+</strong>
              <span className="text-sm md:text-base text-gray-400 uppercase tracking-wider">Projects</span>
            </div>
            <div className="about-stat-divider w-px h-12 bg-cyan-500/30 self-center hidden md:block" />
            <div className="about-stat text-center animate-scale-up animation-delay-1200">
              <strong className="block text-4xl md:text-5xl font-black text-cyan-400">10+</strong>
              <span className="text-sm md:text-base text-gray-400 uppercase tracking-wider">Technologies</span>
            </div>
          </div>

          {/* Tags – slide in from left */}
          <div className="about-tags flex flex-wrap justify-center md:justify-start gap-3 animate-slide-in-left animation-delay-1000">
            {["React.js", "Tailwind CSS", "TypeScript", "REST APIs", "Agile", "Git"].map((tag, i) => (
              <span
                key={tag}
                className="about-tag px-5 py-2 bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 rounded-full text-sm font-medium animate-fade-in animation-delay-[1200ms]"
                style={{ animationDelay: `${1200 + i * 150}ms` }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions – bounce in */}
          <div className="about-actions flex flex-col sm:flex-row gap-6 justify-center md:justify-start pt-8 animate-bounce-in animation-delay-1400">
            <a
              href="/athilauv_CV.pdf"
              download
              className="btn-main px-8 py-4 bg-cyan-500 text-black font-bold rounded-full text-lg hover:bg-cyan-400 hover:shadow-xl hover:shadow-cyan-500/40 transition-all duration-300 flex items-center gap-2 group"
            >
              Download CV
              <span className="arrow group-hover:translate-x-1 transition-transform">↗</span>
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