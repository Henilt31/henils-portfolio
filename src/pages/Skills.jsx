import Footer from '../components/Footer.jsx'
import useReveal from '../components/useReveal.js'
import './Skills.css'

const groups = [
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'C#', 'Solidity', 'Dart'] },
  { label: 'Frameworks & interfaces', items: ['React', 'Next.js', 'Node.js', 'Express.js', 'Hono', 'FastAPI', 'Tailwind CSS', '.NET', 'WPF', 'Electron', 'Tauri', 'Plasmo'] },
  { label: 'Backend & data', items: ['PostgreSQL', 'Prisma ORM', 'SQLite', 'Supabase', 'REST APIs', 'WebSockets', 'Docker', 'Docker Compose'] },
  { label: 'AI & automation', items: ['Large Language Models (LLMs)', 'AI Agents', 'Multi-provider LLM Integration', 'Local AI', 'Ollama', 'AI Assistant Development', 'AI Workflow Automation', 'Desktop Automation', 'Browser Automation', 'Win32 API', 'Windows UI Automation', 'Voice Interfaces'] },
  { label: 'Web3 & blockchain', items: ['Blockchain Development', 'Web3', 'EVM', 'Ethereum', 'Solidity Smart Contracts', 'ethers.js', 'Sui Blockchain', 'Move', 'Arweave', 'AO Protocol', 'Decentralized Applications (dApps)', 'Decentralized Storage', 'Wallet Integration'] },
  { label: 'Tools & practice', items: ['Git', 'GitHub', 'Linux', 'Windows Development', 'API Integration', 'Postman', 'npm', 'pnpm', 'CLI Development', 'Debugging', 'System Integration', 'Local-first Architecture'] },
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
