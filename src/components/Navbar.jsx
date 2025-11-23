import React, { useState, useCallback } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/images/logo.svg";
import ThemeToggle from "./ThemeToggle";
import "./Navbar.css";
const cvPath = "/AbdikaniCv.pdf";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleOpen = useCallback(() => setOpen((o) => !o), []);
  const onKeyToggle = useCallback(
    (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleOpen();
      }
    },
    [toggleOpen]
  );

  const toggleRef = React.useRef(null);
  const navRef = React.useRef(null);

  React.useEffect(() => {
    if (open) {
      const firstLink =
        navRef.current && navRef.current.querySelector("a");
      if (firstLink) firstLink.focus();

      const onKey = (e) => {
        if (e.key === "Escape") {
          setOpen(false);
          if (toggleRef.current) toggleRef.current.focus();
        }
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }
  }, [open]);

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="container">

        {/* BRAND */}
        <NavLink className="brand" to="/">
          <img src={logo} alt="Abdikani logo" />
          <span>Abdikani</span>
        </NavLink>

        {/* MOBILE TOGGLE */}
        <button
          ref={toggleRef}
          className={`nav-toggle ${open ? "open" : ""}`}
          onClick={toggleOpen}
          onKeyDown={onKeyToggle}
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span className="hamburger" />
        </button>

        {/* DESKTOP/TABLET CONTROLS */}
        <div className="top-contact">
          {/* WhatsApp Icon */}
          <a
            href="https://wa.me/252613056964"
            target="_blank"
            rel="noreferrer"
            className="contact-whatsapp"
            aria-label="WhatsApp"
            title="WhatsApp"
          >
            {/* Large SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 32 32" fill="#25D366">
            <path d="M16.027 3C9.383 3 4 8.383 4 15.027c0 2.652.863 5.102 2.328 7.074L4 29l7.137-2.273A12.93 12.93 0 0 0 16.027 27C22.672 27 28 21.617 28 14.973S22.672 3 16.027 3zm6.27 18.5c-.258.727-1.52 1.375-2.109 1.441-.563.066-1.242.094-2-.125-.461-.141-1.055-.344-1.82-.676-3.207-1.387-5.293-4.602-5.453-4.82-.16-.215-1.301-1.734-1.301-3.309 0-1.574.82-2.352 1.113-2.676.293-.324.641-.406.855-.406.215 0 .43.004.617.012.199.008.465-.074.727.555.262.629.891 2.152.969 2.309.078.156.129.34.023.555-.105.215-.16.348-.32.535-.16.187-.336.418-.48.562-.16.16-.328.332-.141.648.187.32.828 1.367 1.781 2.215 1.223 1.09 2.254 1.43 2.574 1.586.32.16.504.133.688-.078.184-.215.793-.926 1.004-1.246.211-.32.422-.27.703-.16.282.11 1.785.84 2.094.992.309.156.516.234.594.367.078.133.078.77-.18 1.496z"/>
            </svg>

          </a>

          {/* CV Text */}
          <a
            href={cvPath}
            className="cv-link"
            download="AbdikaniCv.pdf"
          >
            Cv
          </a>

          {/* Theme Toggle Icons */}
          <ThemeToggle />
        </div>

        {/* NAV LINKS */}
        <ul
          id="primary-navigation"
          ref={navRef}
          className={`nav-links ${open ? "open" : ""}`}
          onClick={() => setOpen(false)}
        >
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/projects">Projects</NavLink></li>
          <li><NavLink to="/skills">Skills</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>

      </div>
    </nav>
  );
}
