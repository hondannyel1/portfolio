import { useState } from 'react'
import Index from './Index.jsx'
import Footer from './footer.jsx'
import About from './About.jsx'
import Experience from './experience.jsx'
import Projects from './Projects.jsx' 
import Contact from './contact.jsx'
function App() {
  return (
    <>
    <section id="home">
      <Index/>
    </section>
    <section id="about">
      <About/>
    </section>
    <section id="experience">
      <Experience/>
    </section>
    <section id="projects">
      <Projects/>
    </section>
    <section id="contact">
      <Contact/>
    </section>
    <Footer/>
    </> 
  );
}

export default App;
