// src/pages/About.jsx
import React from "react";
import Tilt3D from "../components/effects/Tilt3D";
import LOGO from "../assets/images/digital.png";

const About = () => {
  return (
    <section
      id="nosotros"
      className="nosotros py-5 d-flex align-items-center justify-content-center"
    >
      <div className="container min-vh-100 d-flex align-items-center justify-content-center">
        <div className="row align-items-center">
          {/* Imagen con efecto 3D */}
          <div
            className="col-12 col-md-6 d-flex justify-content-center mb-4 mb-md-0"
            data-aos="fade-right"
          >
            <div
              className="image-wrapper"
              style={{ maxWidth: "320px", width: "100%" }}
            >
              <Tilt3D intensity={15} glareIntensity={0.25}>
                <img
                  src={LOGO}
                  alt="Estudiantes PlayTech Academy"
                  className="img-fluid rounded shadow-lg"
                  loading="lazy"
                  style={{
                    width: "100%",
                    boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
                    transition: "box-shadow 0.3s ease",
                  }}
                />
              </Tilt3D>
            </div>
          </div>

          {/* Texto */}
          <div
            className="col-12 col-md-6 d-flex flex-column justify-content-center"
            data-aos="fade-left"
          >
            <h2 className="mb-3">Nuestra filosofía</h2>

            <p className="mb-3 text-paragraph">
              En Genius7 Academy desarrollamos experiencias educativas
              prácticas, utilizando la tecnología como una herramienta para
              aprender, crear y transformar el entorno.
            </p>

            <div className="text-center mt-4">
              <a href="#home" className="btn btn-tech d-inline-block px-4">
                Ir al Inicio
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
