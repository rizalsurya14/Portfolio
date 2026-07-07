import Navbar from "./portfolio/components/Navbar";
import Hero from "./portfolio/components/Hero";
import Skills from "./portfolio/components/Skills";
import Projects from "./portfolio/components/Projects";
import Contact from "./portfolio/components/Contact";
import Certification from "./portfolio/components/Certification";
import Footer from "./portfolio/components/Footer";
import "./index.css";

function App() {
  return (
    <div className="page">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Certification />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
