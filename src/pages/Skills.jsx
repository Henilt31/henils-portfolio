import Footer from '../components/Footer.jsx'
import useReveal from '../components/useReveal.js'
import './Skills.css'

const groups = [
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'C#', 'Solidity'] },
  { label: 'Product engineering', items: ['React', 'Next.js', 'Node.js', 'Hono', 'FastAPI', '.NET / WPF', 'Tauri', 'Electron'] },
  { label: 'Data & infrastructure', items: ['PostgreSQL', 'Prisma', 'SQLite', 'Supabase', 'Docker', 'Git'] },
  { label: 'AI & systems', items: ['LLMs', 'AI agents', 'Local AI / Ollama', 'Multi-provider routing', 'Automation', 'Win32 / UI Automation'] },
  { label: 'Web3', items: ['EVM / Ethereum', 'ethers.js', 'Sui / Move', 'Arweave / AO'] },
]

export default function Skills() {
  useReveal('skills')
  return (
    <div className="skills-page page-enter">
      <header className="skills-header"><span className="section-index">TOOLS ARE A MEANS, NOT THE POINT</span><h1>Things I work with<span>.</span></h1><p>My current toolbox is shaped by the products I’m curious enough to build.</p></header>
      <div className="skills-list">{groups.map((group, index) => <section className="skills-group reveal" key={group.label}><div className="skills-group-label"><span>0{index + 1}</span>{group.label}</div><div className="skills-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></section>)}</div>
      <section className="skills-note reveal"><span className="section-index">HOW I LIKE TO WORK</span><p>Start with the problem. Choose the smallest useful system. Keep the important decisions visible. Learn from what actually ships.</p></section>
      <Footer/>
    </div>
  )
}
