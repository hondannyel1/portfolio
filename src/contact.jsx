import './Contact.css'

function Contact() {
    return (
      <section className="contact-section">
      <div className="contact-heading">
      <p className="contact-kicker">Start a conversation</p>
      <div className="title">Contact</div>
      <h2>Have a project in mind? Let's collaborate and bring your ideas to life.</h2>
      <p className="contact-intro">Whether you're looking to fill a frontend engineering role, collaborate on a freelance project, or discuss an innovative startup idea, I'd love to connect. I'm always open to new opportunities and meaningful conversations.</p>
      <a className="whatsapp-link" href='https://wa.me/message/KSLE7CWYVNNYL1'> <button className="whatsapp"> <i className="fa-brands fa-whatsapp"></i> Get in touch</button> </a>
      </div>
   <div className="contact-links">

        <div className="contact-info">
    <label className='email'>Email</label>
    <div className="email-row">
       <i className="fa-regular fa-envelope"></i>
       <a href='mailto:adetimehindaniel@outlook.com' className='gmail'>adetimehindaniel@outlook.com</a>
    </div>
</div>
   <div className='contact-info'>
    <label className='github'> Github</label>
     <div className="email-row">
   <i className="fa-brands fa-github"></i>
    <a  className='github-link' href='https://github.com/hondannyel1' >Github.com/hondannyel1 </a>
   </div> 
    </div> 
 <div className='contact-info'>
    <label  className='linkedin'> Linkedin</label>
     <div className="email-row">
   <i className="fa-brands fa-square-linkedin"></i>
    <a  className='linkedin-link'href='https://www.linkedin.com/in/adetimehin-daniel-8a515a285' >linkedin.com/in/Adetimehin-Daniel</a>
   </div> 
    </div> 

 <div className='contact-info'>
    <label className='location'> Location</label>
     <div className="email-row">
   <i className="fa-solid fa-location-dot"></i>
     <a> Lagos, Nigeria.</a>
   </div> 
    </div> 

   </div>

     </section>  );
}
export default Contact;