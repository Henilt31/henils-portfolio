import Footer from '../components/Footer.jsx'
import ProjectArt from '../components/ProjectArt.jsx'
import useReveal from '../components/useReveal.js'
import { caseStudies } from '../data/caseStudies.js'
import { projects } from '../data/projects.js'
import './CaseStudy.css'

export default function CaseStudy({ slug, setPage }) {
  const project = projects.find(item => item.slug === slug) || projects[0]
  const story = caseStudies[project.slug]
  useReveal(`case-${project.slug}`)
  return (
    <article className="case-page page-enter">
      <header className="case-header">
        <button className="case-back" onClick={() => setPage('projects')}>← All projects</button>
        <div className="case-heading-row"><span className="section-index">PROJECT NOTES / {project.number}</span><span className="case-category">{project.category}</span></div>
        <h1>{project.name}<span>.</span></h1>
        <p className="case-summary">{project.summary}</p>
        <div className="case-links"><a href={project.repo} target="_blank" rel="noreferrer">View source on GitHub ↗</a>{project.live && <a href={project.live} target="_blank" rel="noreferrer">Visit live project ↗</a>}</div>
      </header>
      <div className="case-art-wrap reveal"><ProjectArt project={project}/></div>
      <div className="case-meta reveal"><div><span>MY ROLE</span><b>{project.role}</b></div><div><span>FOCUS</span><b>{project.category}</b></div><div><span>STACK</span><b>{project.stack.join(' · ')}</b></div></div>
      <div className="case-story">
        <section className="case-story-section reveal"><span className="section-index">01 / THE IDEA</span><div><h2>{story.premise}</h2><p>{story.challenge}</p></div></section>
        <section className="case-story-section reveal"><span className="section-index">02 / THE APPROACH</span><div><h2>Make the complex<br/><em>feel considered.</em></h2><p>{story.approach}</p></div></section>
        <section className="case-story-section reveal"><span className="section-index">03 / WHAT I LEARNED</span><div><h2>Still becoming.</h2><p>{story.reflection}</p><ul className="case-highlights">{story.highlights.map(item => <li key={item}><span>↗</span>{item}</li>)}</ul></div></section>
      </div>
      <div className="case-next"><button onClick={() => setPage('projects')}>Back to all work <span>↗</span></button></div>
      <Footer/>
    </article>
  )
}
