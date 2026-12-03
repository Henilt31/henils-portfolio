import useReveal from '../components/useReveal.js'
import Footer from '../components/Footer.jsx'
import './Skills.css'

const groups = [
  {label:'Languages',items:['JavaScript','TypeScript','Python','Java','HTML5','CSS3']},
  {label:'Frameworks & Libraries',items:['React','Next.js','Node.js','Express.js','Tailwind CSS','ethers.js','REST APIs']},
  {label:'Real-time & Communication',items:['WebRTC','Socket.io','Peer.js','WebSockets','Serverless']},
  {label:'Web3 & Blockchain',items:['Ethereum','Smart Contracts','MetaMask','ethers.js','NFT Marketplace Development','Reservoir API']},
  {label:'Tools & Databases',items:['MongoDB','Git & GitHub','Postman','npm','Cursor AI']},
  {label:'AI & Automation',items:['Generative AI','Prompt Engineering','AI Workflow Automation','LLM Integration','n8n Automation','AI Agents','Multi-Agent Systems','AI Content Automation','Browser Automation','AI Research Workflows']},
]
const achievements = [
  {title:'Smart India Hackathon (SIH)',desc:"Competed in India's largest government-level hackathon, building scalable technical solutions under real-world pressure."},
  {title:'Multiple College Hackathons',desc:'Built rapid prototypes and collaborated in competitive team environments.'},
  {title:'AI Workflow Automation',desc:'Building autonomous AI systems using n8n, LLMs, browser automation, and intelligent workflows.'},
  {title:'AI Content Systems',desc:'Developing automated content pipelines that generate blogs, social posts, and workflow-based publishing systems.'},
  {title:'LeetCode',desc:'Consistently practicing DSA and problem-solving to strengthen engineering fundamentals.'},
  {title:'State-Level Badminton Player',desc:'Competitive sports experience that built discipline, focus, and pressure handling.'},
]

export default function Skills() {
  useReveal('skills')
  return (
    <div className="skills-page page-enter">
      <div className="skills-wrap">
        <h1 className="reveal">Skills &amp; Interests</h1>
        <p className="skills-sub reveal">What I build with and what I'm passionate about.</p>
        {groups.map(g => (
          <div key={g.label} className="skill-section reveal">
            <div className="skill-section-title">{g.label}</div>
            <div className="skill-row">{g.items.map(s => <span key={s} className="skill-pill">{s}</span>)}</div>
          </div>
        ))}
        <div className="passion-card card reveal">
          <h3>What drives me</h3>
          <p>I'm deeply interested in AI automation systems, intelligent workflows, and real-time applications. I enjoy building AI-native products that combine automation, LLMs, browser control, workflow orchestration, and scalable developer tools. Whether it's creating AI agents with n8n, automating content systems, integrating LLMs into products, or experimenting with autonomous workflows — I'm constantly exploring how AI can become a real operational layer for software and businesses. I believe the future belongs to AI-powered systems that operate continuously, intelligently, and autonomously.</p>
        </div>
        <div className="skill-section reveal" style={{marginTop:'3rem'}}>
          <div className="skill-section-title">Highlights</div>
          <div className="achievements-list">
            {achievements.map(a => (
              <div key={a.title} className="ach-item">
                <div className="ach-dot"/>
                <div className="ach-text"><strong>{a.title}</strong> — {a.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  )
}
