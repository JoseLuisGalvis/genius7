// src/pages/Contact.jsx:
import { useState } from "react";
// Importamos los iconos necesarios de Lucide
import {
  Mail,
  MapPin,
  Instagram,
  Linkedin,
  Facebook,
  Send,
  MessageSquare,
} from "lucide-react";

// Para WhatsApp, Lucide no tiene el logo de la marca,
// así que usaremos el icono de MessageSquare o un SVG personalizado.
// Aquí usaremos MessageSquare para mantener la consistencia de la librería.

const Contact = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    mensaje: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.");

    setFormData({
      nombre: "",
      apellido: "",
      email: "",
      telefono: "",
      mensaje: "",
    });
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: "Email",
      content: "contacto@genius7academy.com",
      link: "mailto:contacto@genius7academy.com",
    },
    {
      icon: <MessageSquare size={24} />, // Representando WhatsApp
      title: "WhatsApp",
      content: "+54 9 1234 5678",
      link: "https://wa.me/12345678",
    },
    {
      icon: <MapPin size={24} />,
      title: "Ubicación",
      content: "Provincia de Buenos Aires - Argentina",
      link: null,
    },
  ];

  const socialLinks = [
    { icon: <Instagram size={20} />, link: "#", label: "Instagram" },
    { icon: <Linkedin size={20} />, link: "#", label: "LinkedIn" },
    { icon: <Facebook size={20} />, link: "#", label: "Facebook" },
  ];

  return (
    <section id="contacto" className="contact-section py-5">
      <div className="container py-5">
        <div className="row">
          {/* Columna de Información de Contacto */}
          <div className="col-lg-5 mb-5 mb-lg-0" data-aos="fade-right">
            <h2 className="section-title mb-4">Contacto</h2>
            <p className="contact-intro">
              Construyamos juntos el futuro, desarrollando habilidades para
              mejorar nuestra Calidad de Vida!
            </p>

            <div className="contact-info mt-5">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="contact-item d-flex align-items-start mb-4"
                >
                  <div className="contact-icon me-3">{item.icon}</div>
                  <div>
                    <h5 className="mb-1">{item.title}</h5>
                    {item.link ? (
                      <a href={item.link} className="text-decoration-none">
                        {item.content}
                      </a>
                    ) : (
                      <p className="mb-0">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="social-links mt-4">
              <h5 className="mb-3">Síguenos</h5>
              <div className="d-flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    className="social-icon-link"
                    aria-label={social.label}
                    style={{ color: "inherit" }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Columna del Formulario */}
          <div className="col-lg-7" data-aos="fade-left">
            <div className="contact-form-container p-4 rounded shadow-sm">
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="nombre" className="form-label">
                      Nombre
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="nombre"
                      placeholder="Tu nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="apellido" className="form-label">
                      Apellido
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="apellido"
                      placeholder="Tu apellido"
                      value={formData.apellido}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="email" className="form-label">
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      placeholder="nombre@ejemplo.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="telefono" className="form-label">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      id="telefono"
                      placeholder="+54..."
                      value={formData.telefono}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="mensaje" className="form-label">
                      Mensaje
                    </label>
                    <textarea
                      className="form-control"
                      id="mensaje"
                      rows="5"
                      placeholder="¿En qué podemos ayudarte?"
                      value={formData.mensaje}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  <div className="col-12 mt-4">
                    <button
                      type="submit"
                      className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2"
                    >
                      <span>Enviar Mensaje</span>
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
