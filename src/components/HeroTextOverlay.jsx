// src/components/HeroTextOverlay.jsx
import React from "react";

const HeroTextOverlay = () => {
  return (
    <div className="col-md-6 text-overlay px-0" data-aos="zoom-in">
      <h1 className="display-4 hero-text fw-bold">
        Acercamos la tecnología, el aprendizaje y transformamos futuros
      </h1>

      <h3 className="hero-subtitle">
        Educación tecnológica para niños, niñas y jóvenes
      </h3>

      <a href="#cursos" className="btn btn-tech px-4 py-2 mt-3">
        👉 Conoce Nuestros Cursos
      </a>
    </div>
  );
};

export default HeroTextOverlay;
