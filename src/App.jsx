import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Education from "./components/Education";
import Certification from "./components/Certification";
import Skills from "./components/Skills";
import Project from "./components/Project";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-[#030b1f] min-h-screen">
      <Header />
      <HeroSection />
      <About />
      <Education />
      <Certification />
      <Skills />
      <Project />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;