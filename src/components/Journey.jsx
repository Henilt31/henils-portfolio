import useReveal from './useReveal.js'
import './Journey.css'

const journey = [
  { status: 'Completed', title: 'Diploma in Information Technology', place: 'ITM SLS Baroda University · Vadodara' },
  { status: 'Currently studying', title: 'B.Tech in Computer Science', place: 'Parul University · Vadodara' },
  { status: 'Looking ahead', title: 'M.Tech in AI / Machine Learning', place: 'A future direction I’m working toward' },
]

export default function Journey() {
  useReveal('journey')
  return (
    <section className="journey-section">
      <div className="journey-heading reveal"><span className="section-index">03 / THE PATH SO FAR</span><h2>Learning is<br/><em>the throughline.</em></h2></div>
      <div className="journey-list">{journey.map((item, index) => <article className="journey-item reveal" key={item.title}><div className="journey-marker"><span>{String(index + 1).padStart(2, '0')}</span><i/></div><div><span className="journey-status">{item.status}</span><h3>{item.title}</h3><p>{item.place}</p></div></article>)}</div>
    </section>
  )
}
