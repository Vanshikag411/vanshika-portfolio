import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications'; // Import Certifications
import Achievements from './components/Achievements'; // Import Achievements
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {

  // Custom cursor logic could be added here if desired.

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-orange-500/30 selection:text-orange-500">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Achievements />
      <Certifications />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
