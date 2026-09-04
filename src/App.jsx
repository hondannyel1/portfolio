import { useEffect, useState } from 'react'
import Index from './Index.jsx'
import Footer from './footer.jsx'
import About from './About.jsx'
import Experience from './experience.jsx'
import Projects from './Projects.jsx' 
import Contact from './contact.jsx'
import './App.css'

function SkeletonLoader() {
  return (
    <div className="skeleton-loader" role="status" aria-label="Loading portfolio">
      <div className="skeleton-header" />
      <main className="skeleton-content">
        <div className="skeleton-copy">
          <div className="skeleton-line skeleton-label" />
          <div className="skeleton-line skeleton-title" />
          <div className="skeleton-line skeleton-title skeleton-title-short" />
          <div className="skeleton-line skeleton-text" />
          <div className="skeleton-line skeleton-text skeleton-text-short" />
          <div className="skeleton-actions" />
        </div>
        <div className="skeleton-image" />
      </main>
    </div>
  )
}

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loaderTimer = window.setTimeout(() => setIsLoading(false), 700)

    return () => window.clearTimeout(loaderTimer)
  }, [])

  if (isLoading) {
    return <SkeletonLoader />
  }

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
