import React from 'react';
import './About.css';


function About() {
    return ( <>
        <div>
 <h1 className= "title" > About</h1>

<h2 className="sub-tittle">Designing Technology that solves meaninigful problems.</h2>
<p> I enjoy creating modern web applications with engaging and user-friendly interfaces that are reliable, responsive, and designed around real user needs.
<br/> <br/>
My passion for software engineering comes from solving problems through technology. I love turning ideas into interactive and visually appealing experiences that users find intuitive and enjoyable.
<br/> <br/>
I’m especially interested in front-end development, UI/UX design, and building seamless web applications. Each project is a chance to sharpen my skills, collaborate with others, and create products that make a meaningful impact. </p>
       </div> 
  <div className="info"> 
    <h2> <i class="fa-solid fa-code"></i>  How i work</h2>
 <p className='sub-info'>   <i class="fa-solid fa-circle-check"></i>  Writing clean, well-structured, and easily maintainable code. <br/>
    <i class="fa-solid fa-circle-check"></i>  Building smooth, cross-browser web interfaces and dynamic user experiences.<br/>
    <i class="fa-solid fa-circle-check"></i>  Bringing strong communication, feedback, and teamwork to every project.<br/>
   <i class="fa-solid fa-circle-check"></i>  Continuously upskilling and integrating.<br/>
  </p>  
  </div>     

     <div className="info"> 
    <h2>  <i class="fa-solid fa-bullseye"></i> What i'm focused on</h2>
 <p className='sub-info'>   <i class="fa-solid fa-circle-check"></i>  Writing clean, well-structured, and easily maintainable code. <br/>
    <i class="fa-solid fa-circle-check"></i>  Building smooth, cross-browser web interfaces and dynamic user experiences.<br/>
    <i class="fa-solid fa-circle-check"></i>  Bringing strong communication, feedback, and teamwork to every project.<br/>
   <i class="fa-solid fa-circle-check"></i>  Continuously upskilling and integrating.<br/>
  </p>  
  </div>     
    </>
);
}
export default About;