import React from 'react';
import './Project.css';
import nuru from './assets/nuru.jpeg';
import seun from './assets/seunkitchen.mp4';

function Projects() {
    return (
        <>
            <div>
                <h1 className="title">Projects</h1>
                <h2 className="sub-tittle">Some things I've built.</h2>
                <p className="note">Here are a few projects I've worked on that showcase my skills in frontend development and UI/UX design.</p>
            </div>

            <div className="info">
                    <img src={nuru} alt="Nural Facial" className="project-image" />
                <h2>Nural Facial</h2>
                <h4>Project Type: Conceptual Homepage Design / Brand Website Mockup <br/>
Year: 2026</h4>
                <p> Nural Facial is a luxury facial massage and aesthetics brand focused on restorative, results-driven treatments. I designed a clean, calming homepage that reflects the brand’s ethos of harmony, radiance, and refined self-care.
</p>
            </div>

            <div className="info">
            <video
            autoPlay
            muted
            loop
            playsInline
            src={seun}
            aria-label="Seun Kitchen project preview"
            className="project-video"
            ></video>
                 <h2>Seun Kitchen</h2>
                <h4>Project Type: E-Commerce Web Application <br/>
                 Year: 2026</h4>
                <p> Seun Kitchen is a vibrant online food platform that specilaizes in a wide variety of delicious Nigerian dishes and traditional swallows.
                    I designed and developed a warm, appetizing e-commerce website that celebrates Nigerian cuisine while making ordering simple, fast, and enjoyable.
                </p>
            </div>

           
        </>
    );
}

export default Projects;