// src/pages/Navbar.jsx

import React, { useState } from "react";
import { Sun, Moon } from "lucide-react";
import LOGO from "../assets/images/Genius7.png";

const Navbar = ({ isDark, setIsDark }) => {
  const [collapsed, setCollapsed] = useState(true);

  const toggleDarkMode = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark fixed-top"
      id="home-nav"
    >
      <div className="container">
        {/* Logo */}
        <a
          className="navbar-brand d-flex align-items-center fw-bold mx-1"
          href="#home"
        >
          <img
            src={LOGO}
            alt="Logo Genius7"
            className="Genius7Logo"
            width="80"
            height="80"
            loading="eager"
          />
          <h4 className="m-0 ms-2">Genius7 Academy</h4>
        </a>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          aria-expanded={!collapsed}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className={`collapse navbar-collapse ${!collapsed ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto">
            {["Inicio", "Nosotros", "Robotica", "Cursos", "Contacto"].map(
              (item) => (
                <li className="nav-item" key={item}>
                  <a
                    className="nav-link"
                    href={
                      item === "Inicio" ? "#home" : `#${item.toLowerCase()}`
                    }
                    onClick={() => setCollapsed(true)}
                  >
                    {item}
                  </a>
                </li>
              ),
            )}
          </ul>

          {/* Dark Mode Toggle */}
          <button
            id="darkModeToggle"
            className="btn m-2"
            onClick={toggleDarkMode}
            aria-pressed={isDark}
            title={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
