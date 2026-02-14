// src/App.jsx:
import { useEffect, useState } from "react";
import AOS from "aos";
import Navbar from "./pages/Navbar";
import Hero from "./pages/Hero";
import About from "./pages/About";
import Robotica from "./pages/Robotica";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer";
import "aos/dist/aos.css";

function App() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("darkMode") === "enabled";
  });

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-out-cubic",
      once: true,
      offset: 50,
    });
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", isDark);
    localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
  }, [isDark]);

  return (
    <>
      <Navbar isDark={isDark} setIsDark={setIsDark} />
      <Hero />
      <About />
      <Robotica />
      <Courses />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
