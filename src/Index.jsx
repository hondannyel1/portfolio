import React from 'react';
import './index.css';
import img from './assets/cool.jpeg';
function Index(){
return(   <> 
 <div className="header">
   <h1 className="header-logo">ADETIMEHIN DANIEL</h1>
 <button>Home</button>
  <button>About</button>
     <button>Experience</button>
     <button>Projects</button>
     <button>Contact</button> 
   </div>

<nav className="intro"> SOFTWARE ENGINEER </nav>

<p className="idea">Transforming complex ideas into simple, powerful, user-friendly software.</p>

I'm Adetimehin Daniel, a frontend developer who turns creative ideas into elegant website designs, fluid user interfaces, and engaging web products.
<br/>
<button className='projects' >Explore Projects <i class="fa-solid fa-right-long fa-3xs"></i>  </button> 
<button className='cv'> Download CV <i className="fa-solid fa-download" aria-hidden="true"></i> </button> <br/>
<div className="imagecover"><img src={img} alt="cool" className="img"/ >
  <br/> <a> Adetimehin Daniel </a>
  <p className='details'> 
  Software Engineer
    <br/>  <br/>
  <i class="fa-solid fa-location-dot"></i> Lagos, Nigeria.
  </p>
   </div>
 <div className=" marquee-container"> 
<span>  FRONT-END DEVELOPER   <i class="fa-solid fa-diamond"></i>  HTML  <i class="fa-solid fa-diamond"></i>  CSS  <i class="fa-solid fa-diamond"></i>  JAVASCRIPT  <i class="fa-solid fa-diamond"></i>   REACT   <i class="fa-solid fa-diamond"></i>  JAVASCRIPT  <i class="fa-solid fa-diamond"></i> FRONT-END DEVELOPER   <i class="fa-solid fa-diamond"></i>  HTML  <i class="fa-solid fa-diamond"></i>  CSS  <i class="fa-solid fa-diamond"></i>  JAVASCRIPT  <i class="fa-solid fa-diamond"></i>   REACT   <i class="fa-solid fa-diamond"></i>  JAVASCRIPT  <i class="fa-solid fa-diamond"></i>   </span>
  </div>
</> 
);
};
export default Index;