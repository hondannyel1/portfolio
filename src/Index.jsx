import React, { useEffect, useState } from 'react';
import './index.css';
import img from './assets/daniel.jpeg';
import cvFile from './assets/techcv.pdf';
function Index(){
const [activeSection, setActiveSection] = useState('home');
const [isMenuOpen, setIsMenuOpen] = useState(false);

useEffect(() => {
  const sectionIds = ['home', 'about', 'experience', 'projects', 'contact'];

  const updateActiveSection = () => {
    const headerOffset = 120;
    let currentSection = 'home';

    sectionIds.forEach((sectionId) => {
      const section = document.getElementById(sectionId);
      if (section && section.getBoundingClientRect().top <= headerOffset) {
        currentSection = sectionId;
      }
    });

    setActiveSection(currentSection);
  };

  updateActiveSection();
  window.addEventListener('scroll', updateActiveSection, { passive: true });

  return () => window.removeEventListener('scroll', updateActiveSection);
}, []);

const goToSection = (sectionId) => {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  setIsMenuOpen(false);
};

return(   <> 
 <div className="header">
   <h1 className="header-logo">ADETIMEHIN DANIEL</h1>
 <button className="menu-toggle" type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-expanded={isMenuOpen} aria-controls="site-navigation" aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}>
   <i className={isMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} aria-hidden="true"></i>
 </button>
 <nav className={`site-navigation${isMenuOpen ? ' is-open' : ''}`} id="site-navigation" aria-label="Main navigation">
 <button className={activeSection === 'home' ? 'active' : ''} type="button" onClick={() => goToSection('home')} aria-current={activeSection === 'home' ? 'page' : undefined}>Home</button>
  <button className={activeSection === 'about' ? 'active' : ''} type="button" onClick={() => goToSection('about')} aria-current={activeSection === 'about' ? 'page' : undefined}>About</button>
    <button className={activeSection === 'experience' ? 'active' : ''} type="button" onClick={() => goToSection('experience')} aria-current={activeSection === 'experience' ? 'page' : undefined}>Experience</button>
    <button className={activeSection === 'projects' ? 'active' : ''} type="button" onClick={() => goToSection('projects')} aria-current={activeSection === 'projects' ? 'page' : undefined}>Projects</button>
    <button className={activeSection === 'contact' ? 'active' : ''} type="button" onClick={() => goToSection('contact')} aria-current={activeSection === 'contact' ? 'page' : undefined}>Contact</button> 
 </nav>
   </div>

<div className="hero-layout">
  <div className="hero-copy">
<nav className="intro"> SOFTWARE ENGINEER </nav>

<p className="idea">Transforming complex ideas into simple, powerful, user-friendly software.</p>

<a className="introduction">I'm Adetimehin Daniel, a frontend developer who turns creative ideas into elegant website designs, fluid user interfaces, and engaging web products.</a>
<br/>
 <button className='projects' type="button" onClick={() => goToSection('projects')} aria-current={activeSection === 'projects' ? 'page' : undefined} >Explore Projects <i class="fa-solid fa-right-long fa-3xs"></i>  </button> 
<a className='cv' href={cvFile} target="_blank" rel="noreferrer"> Download CV <i className="fa-solid fa-download" aria-hidden="true"></i> </a> <br/>
  </div>
 <div className="imagecover"><img src={img} alt="cool" className="img"/ >
  <br/> <a> Adetimehin Daniel </a>
  <p className='details'> 
  Software Engineer
    <br/>  <br/>
  <i class="fa-solid fa-location-dot"></i> Lagos, Nigeria.
  </p>
   </div>
 </div>
 <div className=" marquee-container"> 
<span>  FRONT-END DEVELOPER   <i class="fa-solid fa-diamond"></i>  UI/UX <i class="fa-solid fa-diamond"></i>  CSS  <i class="fa-solid fa-diamond"></i>  JAVASCRIPT  <i class="fa-solid fa-diamond"></i>   REACT   <i class="fa-solid fa-diamond"></i>  JAVASCRIPT  <i class="fa-solid fa-diamond"></i> FRONT-END DEVELOPER   <i class="fa-solid fa-diamond"></i>  HTML  <i class="fa-solid fa-diamond"></i>  CSS  <i class="fa-solid fa-diamond"></i>  JAVASCRIPT  <i class="fa-solid fa-diamond"></i>   REACT   <i class="fa-solid fa-diamond"></i>  JAVASCRIPT  <i class="fa-solid fa-diamond"></i> NODE.JS  </span>
  </div>
</> 
);
};
export default Index;