import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import Starfield from "./Starfield";

const links = [
  { to: "/trinity", label: "Trinity" },
  { to: "/focus", label: "Focus" },
  { to: "/worldbuilding", label: "Worlds" },
  { to: "/legacy", label: "Legacy" },
  { to: "/games", label: "Games" },
  { to: "/blog", label: "Blog" },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function backToTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <>
      <Starfield />
      <div className="nebula" aria-hidden="true" />
      <div className="cosmic-haze" aria-hidden="true" />

      <header className="site-header">
        <NavLink className="brand" to="/" end>
          <img className="brand-mark" src="/assets/logo.png" alt="" />
          <span className="brand-name">Christian Daniel Jensen</span>
        </NavLink>
        <nav className="nav" aria-label="Primary">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="socials">
          <a className="icon-link" href="https://linktr.ee/cdjensen94" target="_blank" rel="noopener noreferrer" aria-label="Linktree">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M4 8h16M12 4v16M8 12h8" strokeLinecap="round" />
            </svg>
          </a>
          <a className="icon-link" href="https://github.com/Continuum-Universes-Studio" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.8c.85 0 1.7.12 2.5.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .27.18.59.69.48A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
            </svg>
          </a>
          <a className="icon-link" href="https://continuum-universes.com/" target="_blank" rel="noopener noreferrer" aria-label="Continuum Universes">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="12" r="8" />
              <path d="M4 12h16M12 4c2.5 2.6 2.5 13.4 0 16M12 4c-2.5 2.6-2.5 13.4 0 16" strokeLinecap="round" />
            </svg>
          </a>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </header>

      <div className={`mobile-nav${open ? " is-open" : ""}`} hidden={!open}>
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)}>
            {link.label}
          </NavLink>
        ))}
      </div>

      <Outlet />

      <footer className="site-footer">
        <div>
          <strong>Christian Daniel Jensen</strong>
          <p>One Mind, many universes, unlimited creativity!</p>
        </div>
        <p className="footer-note">Content held from christian-daniel-jensen.com</p>
      </footer>

      <button
        className={`to-top${showTop ? " is-visible" : ""}`}
        type="button"
        aria-label="Back to top"
        aria-hidden={!showTop}
        tabIndex={showTop ? 0 : -1}
        onClick={backToTop}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M6 14l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </>
  );
}
