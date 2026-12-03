import { useMemo, useState } from 'react'
import Footer from '../components/Footer.jsx'
import ProjectArt from '../components/ProjectArt.jsx'
import useReveal from '../components/useReveal.js'
import { projects } from '../data/projects.js'
import './Projects.css'

const categories = ['All', ...new Set(projects.map(project => project.category))]

export default function Projects({ setPage }) {
  const [category, setCategory] = useState('All')
  const visibleProjects = useMemo(() => category === 'All' ? projects : projects.filter(project => project.category === category), [category])
  useReveal(`projects-${category}`)
  return (
    <div className="projects-page page-enter">
      <header className="projects-header">
        <span className="section-index">A FEW THINGS IN PROGRESS AND IN THE WORLD</span>
        <h1>Selected work<span>.</span></h1>
        <p>Small experiments and ambitious systems, all made to learn by doing.</p>
      </header>
      <div className="project-filters" aria-label="Filter projects">
        {categories.map(item => <button key={item} onClick={() => setCategory(item)} className={item === category ? 'is-active' : ''} aria-pressed={item === category}>{item}</button>)}
      </div>
      <div className="project-listing">
        {visibleProjects.map(project => (
          <article key={project.slug} className="project-listing-card reveal">
            <button className="project-listing-art" onClick={() => setPage('caseStudy', project.slug)} aria-label={`Read about ${project.name}`}><ProjectArt project={project}/></button>
            <div className="project-listing-info">
              <div className="project-listing-meta"><span>{project.number} / 06</span><span>{project.category}</span></div>
              <button className="project-listing-title" onClick={() => setPage('caseStudy', project.slug)}>{project.name}<span>↗</span></button>
              <p>{project.summary}</p>
              <div className="project-listing-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
              <div className="project-listing-links"><button onClick={() => setPage('caseStudy', project.slug)}>Read project notes ↗</button><a href={project.repo} target="_blank" rel="noreferrer">Source on GitHub ↗</a>{project.live && <a href={project.live} target="_blank" rel="noreferrer">Visit live project ↗</a>}</div>
            </div>
          </article>
        ))}
      </div>
      <Footer/>
    </div>
  )
}
