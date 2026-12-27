"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="page" id="home">
      <header className="topbar">
        <button
          className={`menu-button ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="sidebar"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          YOUR BRAND
        </a>
      </header>

      <button
        className={`backdrop ${menuOpen ? "visible" : ""}`}
        type="button"
        aria-label="Close menu"
        tabIndex={menuOpen ? 0 : -1}
        onClick={() => setMenuOpen(false)}
      />

      <aside
        className={`sidebar ${menuOpen ? "open" : ""}`}
        id="sidebar"
        aria-hidden={!menuOpen}
      >
        <div className="sidebar-heading">MENU</div>
        <nav aria-label="Main navigation">
          {links.map((link, index) => (
            <a
              className="nav-link"
              href={link.href}
              key={link.label}
              style={{ "--item-index": index } as React.CSSProperties}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-number">0{index + 1}</span>
              <span>{link.label}</span>
              <span className="nav-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
        <div className="sidebar-footer">MADE WITH NEXT.JS</div>
      </aside>

      <section className="hero">
        <p className="eyebrow">WELCOME</p>
        <h1>Welcome to this useless home page</h1>
        <p className="intro">A clean, simple starting point for your next project.</p>
        <span className="hero-line" aria-hidden="true" />
      </section>

      <footer className="page-footer">© {new Date().getFullYear()} YOUR BRAND</footer>
    </main>
  );
}
