import { featuredProjects } from '../data/projects.js'
import ProjectArt from './ProjectArt.jsx'
import useReveal from './useReveal.js'
import './SelectedWork.css'

export default function SelectedWork({ setPage }) {
  useReveal('selected-work')
  return (
    <section className="selected-work" aria-labelledby="selected-work-heading">
      <div className="section-heading reveal">
        <div><span className="section-index">01 / SELECTED WORK</span><h2 id="selected-work-heading">Built with curiosity.<br/><em>Shipped with care.</em></h2></div>
        <p>A few open tabs from my ongoing exploration of software, AI, and useful tools.</p>
      </div>
      <div className="featured-grid">
        {featuredProjects.map((project, index) => (
          <article className={`featured-project featured-project-${index + 1} reveal`} key={project.slug}>
            <button className="featured-art-button" onClick={() => setPage('caseStudy', project.slug)} aria-label={`Read the ${project.name} case study`}><ProjectArt project={project}/></button>
            <div className="featured-meta"><span>{project.category}</span><span>{project.number} / 04</span></div>
            <button className="featured-title" onClick={() => setPage('caseStudy', project.slug)}>{project.name}<span>↗</span></button>
            <p>{project.summary}</p>
            <div className="featured-tags">{project.stack.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>
          </article>
        ))}
      </div>
      <button className="all-work-link reveal" onClick={() => setPage('projects')}>See all projects <span>↗</span></button>
    </section>
  )
}
