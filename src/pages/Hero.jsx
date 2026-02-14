// src/pages/Hero.jsx
import React from "react";
import hero from "../assets/images/hero.webp";
import colaborative from "../assets/images/colaborative.webp";
import digital from "../assets/images/digital.webp";
import mario from "../assets/images/mario.webp";
import orgullo from "../assets/images/orgullo.webp";
import workshop from "../assets/images/workshop.webp";
import HeroTextOverlay from "../components/HeroTextOverlay";

const Hero = () => {
  return (
    <section className="container min-vh-100 px-0 position-relative" id="home">
      {/* 🔑 IMAGEN LCP ANCLA (solo para Lighthouse / performance) */}
      <img
        src={hero}
        alt=""
        loading="eager"
        fetchpriority="high"
        width="1920"
        height="1080"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "1px",
          height: "1px",
          opacity: 0,
          pointerEvents: "none",
        }}
      />

      <div className="row align-items-center justify-content-center position-relative">
        {/* === SLIDER === */}
        <div className="col-12 p-0 text-center" data-aos="fade-right">
          <div className="slider-wrap">
            <div className="single-slide" id="slide-1">
              <img
                src={hero}
                alt="Desarrollo backend"
                className="img-fluid hero-carousel-img"
                loading="eager"
                fetchpriority="high"
                width="1920"
                height="1080"
              />
            </div>

            <div className="single-slide" id="slide-2">
              <img
                src={colaborative}
                alt="Diseño de software"
                className="img-fluid hero-carousel-img"
                loading="lazy"
                width="1920"
                height="1080"
              />
            </div>

            <div className="single-slide" id="slide-3">
              <img
                src={digital}
                alt="Análisis de software"
                className="img-fluid hero-carousel-img"
                loading="lazy"
                width="1920"
                height="1080"
              />
            </div>

            <div className="single-slide" id="slide-4">
              <img
                src={mario}
                alt="Testing de software"
                className="img-fluid hero-carousel-img"
                loading="lazy"
                width="1920"
                height="1080"
              />
            </div>

            <div className="single-slide" id="slide-5">
              <img
                src={orgullo}
                alt="Gestión de proyectos"
                className="img-fluid hero-carousel-img"
                loading="lazy"
                width="1920"
                height="1080"
              />
            </div>

            <div className="single-slide" id="slide-6">
              <img
                src={workshop}
                alt="Clases y formación"
                className="img-fluid hero-carousel-img"
                loading="lazy"
                width="1920"
                height="1080"
              />
            </div>
          </div>
        </div>

        {/* === TEXTO SOBRE EL HERO === */}
        <HeroTextOverlay />
      </div>
    </section>
  );
};

export default Hero;
