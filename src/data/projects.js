export const projects = [
  {
    slug: 'nova', name: 'Nova', category: 'AI platform', number: '01',
    summary: 'A self-hosted workspace for autonomous AI teammates, built around isolated sandboxes, persistent memory, schedules, and plugins.',
    role: 'Product engineering', stack: ['TypeScript', 'React', 'Postgres', 'Prisma', 'Docker'],
    repo: 'https://github.com/Henilt31/nova', accent: 'sage',
  },
  {
    slug: 'orbit-intelligence', name: 'Orbit Intelligence', category: 'Local-first software', number: '02',
    summary: 'A Windows assistant with spotlight-style search, a voice orb, and permission-gated desktop automation. Core workflows can run without a mandatory cloud.',
    role: 'Product engineering', stack: ['C#', '.NET 8', 'WPF', 'SQLite', 'Win32 / UIA'],
    repo: 'https://github.com/Henilt31/orbit-intelligence', accent: 'clay',
  },
  {
    slug: 'friday-core', name: 'Friday Core', category: 'AI infrastructure', number: '03',
    summary: 'A provider-flexible assistant core and CLI, designed to route requests across hosted and local language models.',
    role: 'Backend and CLI', stack: ['Node.js', 'NVIDIA', 'Groq', 'Gemini', 'Ollama'],
    repo: 'https://github.com/Henilt31/friday-core', accent: 'blue',
  },
  {
    slug: 'cue', name: 'Cue', category: 'Browser tooling', number: '04',
    summary: 'A browser extension for context-aware writing on LinkedIn and X, with relationship memory to make follow-ups feel more personal.',
    role: 'Product engineering', stack: ['TypeScript', 'Next.js', 'Plasmo', 'Supabase'],
    repo: 'https://github.com/Henilt31/Cue', accent: 'rose',
  },
  {
    slug: 'aegisra', name: 'Aegisra', category: 'Web3 security', number: '05',
    summary: 'A security layer for decentralized apps that combines static contract analysis with post-deployment monitoring and risk scoring.',
    role: 'Product engineering', stack: ['React', 'Node.js', 'EVM', 'AO', 'Arweave'],
    repo: 'https://github.com/Henilt31/aegisra', accent: 'sand',
  },
  {
    slug: 'peervault', name: 'PeerVault', category: 'Web3 payments', number: '06',
    summary: 'A non-custodial escrow concept for crypto-to-fiat payments, with on-chain settlement and an AI copilot for deal guidance.',
    role: 'Product engineering', stack: ['Solidity', 'React', 'Express', 'ethers v6'],
    repo: 'https://github.com/Henilt31/peervault', live: 'https://peervault.vercel.app/', accent: 'olive',
  },
]

export const featuredProjects = projects.slice(0, 4)
