import AboutSection from '../components/AboutSection.jsx'
import Footer from '../components/Footer.jsx'
import Journey from '../components/Journey.jsx'
import SelectedWork from '../components/SelectedWork.jsx'
import './Home.css'

export default function Home({ setPage }) {
  return (
    <div className="home-page page-enter">
      <section className="hero editorial-hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot"/>Independent developer · Vadodara, India</p>
          <h1>Hi, I’m Henil.<br/><em>I build things</em><br/>to understand them.</h1>
          <p className="hero-summary">I’m a computer science student and software developer exploring AI systems, local-first tools, and thoughtful software. I learn by shipping.</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => setPage('projects')}>Explore selected work <span aria-hidden="true">↗</span></button>
            <button className="btn-ghost" onClick={() => setPage('contact')}>Get in touch <span aria-hidden="true">↗</span></button>
          </div>
        </div>
        <div className="hero-aside" aria-label="A note from Henil">
          <span className="hero-aside-mark">“</span><p>Curiosity is a good reason to open a code editor.</p><span className="hero-aside-caption">A small personal principle</span>
        </div>
        <div className="hero-bottomline"><span>Currently building with AI</span><span>Scroll to explore <b>↓</b></span></div>
      </section>
      <SelectedWork setPage={setPage}/>
      <AboutSection setPage={setPage}/>
      <Journey/>
      <Footer/>
    </div>
  )
}


