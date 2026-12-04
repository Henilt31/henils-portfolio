import useReveal from './useReveal.js'
import './AboutSection.css'

const notes = ['Learning by shipping', 'Local-first by instinct', 'AI systems in progress']

export default function AboutSection({ setPage }) {
  useReveal('about-section')
  return (
    <section className="about-section" aria-labelledby="about-heading">
      <div className="about-label reveal"><span className="section-index">02 / A LITTLE ABOUT ME</span><span className="about-rule"/></div>
      <div className="about-layout">
        <h2 className="about-title reveal" id="about-heading">I build systems to make ideas work,<br/><em>then push them until they prove themselves.</em></h2>
        <div className="about-copy reveal">
          <p>I care about understanding what happens beneath the interface — from the logic and architecture to the failures — because good software should work, make sense, and earn trust.</p>
          <ul className="about-notes">{notes.map(note => <li key={note}><span>↗</span>{note}</li>)}</ul>
          <button className="about-more" onClick={() => setPage('skills')}>More about my approach <span>↗</span></button>
        </div>
      </div>
    </section>
  )
}
