// src/pages/Robotica.jsx
import Robot3D from "./Robot3D";

const Robotica = () => {
  return (
    <section id="robotica" className="robotica-section">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-2" data-aos="fade-down">
          <h2 className="section-title">
            <span className="title-icon">🤖</span>
            Robótica
          </h2>
          <p className="section-subtitle">
            Explora el futuro de la tecnología con robots interactivos
          </p>
        </div>

        {/* Robot 3D Container */}
        <div
          className="robot-container"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <Robot3D />
        </div>

        {/* Descripción */}
        <div className="row mt-2" data-aos="fade-up" data-aos-delay="400">
          <div className="col-md-4 mb-1">
            <div className="feature-card">
              <div className="feature-icon">⚙️</div>
              <h4>Animación Realista</h4>
              <p>
                Movimiento fluido y natural usando Three.js y GSAP para
                transiciones suaves
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-1">
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h4>Iluminación Dinámica</h4>
              <p>
                Sistema de luces avanzado con ojos LED brillantes y sombras
                realistas
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-1">
            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h4>Ciclo Automático</h4>
              <p>
                Secuencia de movimiento completa con pausas programadas de 30
                segundos
              </p>
            </div>
          </div>
        </div>

        {/* Specs técnicas */}
        <div
          className="tech-specs mt-2"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          <h4 className="text-center mb-1">Especificaciones Técnicas</h4>
          <div className="row">
            <div className="col-md-3 text-center mb-1">
              <div className="spec-item">
                <strong>Framework</strong>
                <p>Three.js r150+</p>
              </div>
            </div>
            <div className="col-md-3 text-center mb-1">
              <div className="spec-item">
                <strong>Animación</strong>
                <p>GSAP 3.12+</p>
              </div>
            </div>
            <div className="col-md-3 text-center mb-1">
              <div className="spec-item">
                <strong>Rendering</strong>
                <p>WebGL 2.0</p>
              </div>
            </div>
            <div className="col-md-3 text-center mb-1">
              <div className="spec-item">
                <strong>Sombras</strong>
                <p>PCF Soft Shadows</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Robotica;
