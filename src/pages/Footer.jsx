// src/pages/Footer.jsx:
import React from "react";
// Importamos Lucide Icons
import {
  Mail,
  MessageCircle,
  Instagram,
  Linkedin,
  Facebook,
} from "lucide-react";
// Importamos el logo para que Vite/Webpack lo procese correctamente
import logo from "../assets/images/Genius7.png";

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  const navigationLinks = [
    { name: "Inicio", id: "home" },
    { name: "Nosotros", id: "nosotros" },
    { name: "Robotica", id: "robotica" },
    { name: "Cursos", id: "cursos" },
    { name: "Contacto", id: "contacto" },
  ];

  const projectLinks = [
    "Programación",
    "Robótica",
    "Inteligencia Artificial",
    "Desarrollo de Juegos",
  ];

  const contactLinks = [
    {
      icon: <Mail size={18} className="me-2" />,
      text: "contacto@genius7academy.org",
      link: "mailto:contacto@genius7academy.org",
    },
    {
      icon: <MessageCircle size={18} className="me-2" />,
      text: "+56 9 1234 5678",
      link: "https://wa.me/12345678",
    },
  ];

  const socialLinks = [
    { icon: <Instagram size={20} />, link: "#", label: "Instagram" },
    { icon: <Linkedin size={20} />, link: "#", label: "LinkedIn" },
    { icon: <Facebook size={20} />, link: "#", label: "Facebook" },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="footer-brand">
              <div className="logo-container mb-3">
                {/* Usamos la variable 'logo' importada arriba */}
                <img
                  src={logo}
                  alt="Genius7 Logo"
                  style={{ width: "100px", height: "auto" }}
                />
              </div>
              <h4>Genius7 Academy</h4>
              <p>
                Acercamos la tecnología, el aprendizaje y transformamos futuros.
              </p>
            </div>
          </div>

          <div className="col-lg-2 col-md-4">
            <h5 className="footer-title">Navegación</h5>
            <ul className="footer-links list-unstyled">
              {navigationLinks.map((link, index) => (
                <li key={index} className="mb-2">
                  <a
                    href={`#${link.id}`}
                    className="text-decoration-none"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-4">
            <h5 className="footer-title">Cursos</h5>
            <ul className="footer-links list-unstyled">
              {projectLinks.map((project, index) => (
                <li key={index} className="mb-2">
                  <a
                    href="#cursos"
                    className="text-decoration-none"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("cursos");
                    }}
                  >
                    {project}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-4">
            <h5 className="footer-title">Contacto</h5>
            <ul className="footer-links list-unstyled">
              {contactLinks.map((contact, index) => (
                <li key={index} className="d-flex align-items-center mb-2">
                  {contact.icon}
                  <a href={contact.link} className="text-decoration-none">
                    {contact.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom d-flex justify-content-between align-items-center flex-wrap gap-3">
          <p className="mb-0">
            &copy; 2026 Genius7 Academy. Todos los derechos reservados.
          </p>
          <div className="social-icons d-flex gap-3">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.link}
                className="social-icon-link text-white"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
