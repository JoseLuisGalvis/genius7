// src/pages/Courses.jsx:
import React, { useState } from "react";
import {
  Code2,
  Cpu,
  BrainCircuit,
  Gamepad2,
  Plus,
  X,
  CheckCircle2,
} from "lucide-react";

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const courses = [
    {
      id: "prog",
      icon: <Code2 size={40} />,
      title: "Programación",
      shortDescription:
        "Domina los lenguajes que mueven el mundo, desde la lógica básica hasta el desarrollo web profesional.",
      fullDescription:
        "Nuestro curso de programación abarca desde los fundamentos algorítmicos hasta el dominio de stacks modernos. Aprenderás a resolver problemas complejos, trabajar con bases de datos y desplegar aplicaciones reales.",
      details: [
        "Python y JavaScript",
        "Algoritmos y Estructuras",
        "Desarrollo Web Fullstack",
        "Git y GitHub",
      ],
      tags: ["Frontend", "Backend", "Lógica"],
    },
    {
      id: "robot",
      icon: <Cpu size={40} />,
      title: "Robótica",
      shortDescription:
        "Crea máquinas inteligentes combinando hardware de vanguardia con programación avanzada.",
      fullDescription:
        "Explora la intersección entre el mundo físico y el digital. Diseña, construye y programa tus propios robots utilizando sensores, actuadores y microcontroladores como Arduino y ESP32.",
      details: [
        "Electrónica Básica",
        "Arduino & Sensores",
        "Mecánica y Diseño",
        "Automatización",
      ],
      tags: ["Hardware", "IoT", "Motores"],
    },
    {
      id: "ia",
      icon: <BrainCircuit size={40} />,
      title: "Inteligencia Artificial",
      shortDescription:
        "Aprende a utilizar y desarrollar modelos de IA para potenciar la creatividad y la productividad.",
      fullDescription:
        "Entiende el funcionamiento de las redes neuronales y cómo integrar modelos de lenguaje (LLMs) en tus proyectos. Un enfoque ético y práctico sobre la tecnología que está cambiando el siglo XXI.",
      details: [
        "Prompt Engineering",
        "Machine Learning",
        "Ética en IA",
        "Automatización con Agentes",
      ],
      tags: ["Data Science", "LLMs", "Futuro"],
    },
    {
      id: "games",
      icon: <Gamepad2 size={40} />,
      title: "Desarrollo de Juegos",
      shortDescription:
        "Diseña mundos inmersivos y mecánicas divertidas utilizando motores líderes en la industria.",
      fullDescription:
        "Convierte tu pasión por los juegos en una carrera técnica. Desde el diseño de niveles y narrativa hasta la programación de físicas y publicación en tiendas digitales.",
      details: [
        "Unity & C#",
        "Diseño de Niveles",
        "Sprites y Animación 2D/3D",
        "Mecánicas de Juego",
      ],
      tags: ["Videojuegos", "Unity", "C#"],
    },
  ];

  return (
    <section id="cursos" className="cursos-section py-5">
      <div className="container py-5">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="section-title">Nuestros Cursos</h2>
          <p className="section-description">
            Formación técnica de alto nivel para las mentes que construirán el
            mañana.
          </p>
        </div>

        <div className="row g-4">
          {courses.map((curso, index) => (
            <div
              key={curso.id}
              className="col-lg-6"
              data-aos="zoom-in"
              data-aos-delay={100 * (index + 1)}
            >
              <div className="curso-card h-100 p-4 position-relative">
                <div className="curso-icon-wrapper mb-3 text-primary">
                  {curso.icon}
                </div>
                <h3 className="curso-title h4 mb-3">{curso.title}</h3>
                <p className="curso-description text-secondary">
                  {curso.shortDescription}
                </p>

                <div className="curso-tags mb-4">
                  {curso.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="badge bg-light text-primary me-2 border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  className="btn btn-outline-primary d-flex align-items-center gap-2"
                  onClick={() => setSelectedCourse(curso)}
                >
                  <Plus size={18} /> Ver más...
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- MODAL UNIFICADO --- */}
      {selectedCourse && (
        <div className="modal-overlay" onClick={() => setSelectedCourse(null)}>
          <div
            className="modal-content-custom"
            onClick={(e) => e.stopPropagation()}
            data-aos="zoom-in"
          >
            <button
              className="close-btn"
              onClick={() => setSelectedCourse(null)}
            >
              <X size={24} />
            </button>

            <div className="modal-body-custom">
              <div className="d-flex align-items-center gap-3 mb-4">
                <div className="modal-icon-header">{selectedCourse.icon}</div>
                <h2 className="m-0">{selectedCourse.title}</h2>
              </div>

              <p className="lead mb-4">{selectedCourse.fullDescription}</p>

              <h5 className="mb-3">¿Qué aprenderás?</h5>
              <div className="row g-2 mb-4">
                {selectedCourse.details.map((detail, idx) => (
                  <div
                    key={idx}
                    className="col-md-6 d-flex align-items-center gap-2"
                  >
                    <CheckCircle2 size={18} className="text-success" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>

              <button
                className="btn btn-primary w-100"
                onClick={() => setSelectedCourse(null)}
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Estilos rápidos para el modal (Puedes moverlos a App.css) */}
      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.7);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 20px;
        }
        .modal-content-custom {
          background: var(--card-bg);
          color: var(--text-primary);
          max-width: 600px;
          width: 100%;
          border-radius: 20px;
          position: relative;
          padding: 40px;
          border: 1px solid var(--border-color);
          box-shadow: 0 20px 50px rgba(0,0,0,0.3);
        }
        .close-btn {
          position: absolute;
          top: 20px;
          right: 20px;
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
        }
        .modal-icon-header {
          background: var(--light-bg);
          padding: 15px;
          border-radius: 12px;
          color: var(--primary-color);
        }
        .curso-card {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 15px;
          transition: transform 0.3s ease;
        }
        .curso-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary-color);
        }
      `}</style>
    </section>
  );
};

export default Courses;
