import './ProjectArt.css'

const studies = {
  nova: { label: 'NOVA / TEAM SPACE', lines: [['memory', 'persistent'], ['runtime', 'isolated'], ['schedule', 'enabled']] },
  'orbit-intelligence': { label: 'ORBIT / LOCAL MODE', lines: [['search', 'ready'], ['voice', 'available'], ['automation', 'permission-gated']] },
  'friday-core': { label: 'FRIDAY / PROVIDERS', lines: [['NVIDIA', 'available'], ['Groq', 'available'], ['Ollama', 'local']] },
  cue: { label: 'CUE / COMPOSER', lines: [['context', 'in view'], ['tone', 'thoughtful'], ['memory', 'connected']] },
  aegisra: { label: 'AEGISRA / ANALYSIS', lines: [['contracts', 'scan'], ['monitoring', 'on-chain'], ['risk', 'review']] },
  peervault: { label: 'PEER VAULT / ESCROW', lines: [['asset', 'USDC'], ['settlement', 'on-chain'], ['copilot', 'ready']] },
}

export default function ProjectArt({ project }) {
  const study = studies[project.slug] || studies.nova
  return (
    <div className={`project-art project-art--${project.accent}`} aria-label={`${project.name} interface study`}>
      <div className="art-window art-window-back"><span/><span/><span/></div>
      <div className="art-window art-window-main">
        <div className="art-window-bar"><span className="art-lights"><i/><i/><i/></span><span>{study.label}</span><span>↗</span></div>
        <div className="art-content">
          <div className="art-heading">{project.name}<span>↗</span></div>
          <p className="art-kicker">A visual study · not a product screenshot</p>
          <div className="art-lines">{study.lines.map(([key, value]) => <div className="art-line" key={key}><span>{key}</span><b><i/>{value}</b></div>)}</div>
        </div>
      </div>
      <span className="art-orbit art-orbit-one"/><span className="art-orbit art-orbit-two"/>
      <span className="art-note">VISUAL STUDY  /  {project.number}</span>
    </div>
  )
}

import './ProjectArt.css'

