import useReveal from './useReveal.js'
import './AboutSection.css'

const notes = ['Learning by shipping', 'Local-first by instinct', 'AI systems in progress']

export default function AboutSection({ setPage }) {
  useReveal('about-section')
  return (
    <section className="about-section" aria-labelledby="about-heading">
      <div className="about-label reveal"><span className="section-index">02 / A LITTLE ABOUT ME</span><span className="about-rule"/></div>
      <div className="about-layout">
        <h2 className="about-title reveal" id="about-heading">I like the moment<br/>an idea becomes<br/><em>something useful.</em></h2>
        <div className="about-copy reveal">
          <p>I’m Henil Thakkar, a computer science student and developer from Vadodara, India. I’m drawn to software that feels capable and grounded: tools that help people think, communicate, and get work done.</p>
          <p>These days, I’m building AI assistants and local-first experiences, learning more about systems design, and exploring how thoughtful interfaces can make complex technology feel approachable.</p>
          <ul className="about-notes">{notes.map(note => <li key={note}><span>↗</span>{note}</li>)}</ul>
          <button className="about-more" onClick={() => setPage('skills')}>More about my approach <span>↗</span></button>
        </div>
      </div>
    </section>
  )
}
