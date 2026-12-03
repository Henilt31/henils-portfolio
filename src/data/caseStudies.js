export const caseStudies = {
  nova: {
    premise: 'What if an AI assistant could live in your own environment and behave more like a teammate than a prompt box?',
    challenge: 'Autonomous agents need useful tools and persistent context, but they also need boundaries. A self-hosted platform has to make the moving parts understandable to the person running it.',
    approach: 'Nova brings isolated execution, persistent memory, schedules, and plugins into one platform. The project explores how these capabilities can be composed while keeping the deployment under the operator’s control.',
    reflection: 'The interesting work is in the seams: making powerful actions visible, keeping agent context coherent, and giving the person in charge a clear way to intervene.',
    highlights: ['Self-hosted deployment', 'Isolated agent sandboxes', 'Persistent memory and schedules', 'Extensible plugin model'],
  },
  'orbit-intelligence': {
    premise: 'A desktop assistant should feel close at hand without sending every interaction to a cloud service.',
    challenge: 'Desktop automation touches real user data and real applications. The interface needs to feel immediate while permissions and local processing remain explicit.',
    approach: 'Orbit combines a spotlight-style search surface with a voice orb and Windows UI automation. Its local-first direction uses .NET, WPF, and SQLite, with automation gated by user permission.',
    reflection: 'Building for the desktop makes trust a product feature. The best shortcut is one the user understands and can control.',
    highlights: ['Spotlight-style search', 'Voice interaction concept', 'Permission-gated automation', 'Local-first Windows architecture'],
  },
  'friday-core': {
    premise: 'The model provider should be a choice at the edge, not a permanent dependency in the core.',
    challenge: 'Different providers have different strengths, costs, and availability. A useful assistant core needs a consistent workflow while accommodating those differences.',
    approach: 'Friday Core focuses on the backend and CLI. It explores a provider chain spanning hosted APIs and local Ollama models, without claiming to be a desktop application.',
    reflection: 'Keeping the product focused on the core made it easier to experiment with routing and command-line workflows without coupling them to a particular interface.',
    highlights: ['Backend and CLI scope', 'Multiple hosted providers', 'Local Ollama option', 'Provider flexibility'],
  },
  cue: {
    premise: 'A good reply starts with context, but gathering context should not interrupt the conversation.',
    challenge: 'Social writing tools often produce generic text because they see only the current message. Useful assistance needs relevant context and a tone that still sounds like the person writing.',
    approach: 'Cue is a browser extension for context-aware replies on LinkedIn and X. Its product direction combines a lightweight writing surface with relationship memory.',
    reflection: 'The hard part is restraint: assistance should reduce the effort of replying while leaving the user in charge of what gets sent.',
    highlights: ['Browser-native writing workflow', 'LinkedIn and X context', 'Relationship memory direction', 'User-controlled final reply'],
  },
  aegisra: {
    premise: 'Contract security can’t stop at deployment; useful signals need to continue after launch.',
    challenge: 'Smart contract teams face different risks before and after deployment. Static analysis and ongoing monitoring solve different parts of the problem.',
    approach: 'Aegisra brings together static contract analysis and post-deployment runtime monitoring with a risk score intended to help prioritize review.',
    reflection: 'Security tools work best when their output gives builders a clear next step, not just another dashboard number.',
    highlights: ['Static contract analysis', 'Post-deployment monitoring', 'Risk scoring concept', 'EVM and AO exploration'],
  },
  peervault: {
    premise: 'Could an on-chain escrow coordinate a practical payment between people using different rails?',
    challenge: 'Peer-to-peer crypto-to-fiat payments involve trust on both sides. Funds need a clear release condition, and users need help understanding the trade-offs.',
    approach: 'PeerVault explores a non-custodial escrow flow with USDC, a helper completing a payment over UPI, and an AI copilot for deal guidance. A live project link is available.',
    reflection: 'The project made the boundary between product design and protocol design feel concrete: every user promise needs an enforceable state transition.',
    highlights: ['Non-custodial escrow concept', 'USDC settlement', 'UPI payment coordination', 'AI deal copilot'],
  },
}
