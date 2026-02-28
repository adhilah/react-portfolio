// components/Navbar.tsx
import { type FC, useState, useEffect } from "react";

const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar: FC = () => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <a href="#hero" className="nav-logo">ATHILA.</a>

      {/* Desktop Links */}
      <ul className="nav-links">
        {navLinks.map((link) => (
          <li key={link.label}>
            <a href={link.href} className="nav-link">{link.label}</a>
          </li>
        ))}
      </ul>

      {/* Hire me button */}
      <a href="#contact" className="nav-hire">Hire Me ↗</a>

      {/* Hamburger */}
      <button
        className={`nav-hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen((p) => !p)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="nav-mobile">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="nav-mobile-link" onClick={() => setMenuOpen(false)}>
            Hire Me ↗
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;