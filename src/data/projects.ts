// The counts verified on 2027-01-01 are a fallback for offline or rate-limited builds.
function source(repo: string, fallbackStars: number) {
  return { label: 'Source', href: `https://github.com/${repo}`, github: { repo, fallbackStars } };
}

export interface Project {
  title: string;
  description: string;
  links: { label: string; href: string; github?: { repo: string; fallbackStars: number } }[];
  highlight?: { summary: string; category: string };
}

export const projects: Project[] = [
  {
    title: 'HEMRA',
    description: 'Compare agent harnesses on pinned tasks. Open a single trial to see the transcript and verifier decision.',
    links: [
      { label: 'Explore HEMRA', href: 'https://hemra.dev/' },
      { label: 'Demo', href: 'https://hemra.dev/app/' },
    ],
    highlight: {
      summary: 'Run two agent harnesses on the same tasks and inspect exactly where their results differ.',
      category: 'Evaluation / Rust',
    },
  },
  {
    title: 'Aura',
    description: 'A Rust gateway for requests, routing and cost tracking across model providers.',
    links: [
      { label: 'Try Aura', href: 'https://aura-llm.dev/' },
      source('UmaiTech/aura-llm-gateway', 15),
      { label: 'Build notes', href: '/blog/building-aura-an-agentic-llm-gateway-in-rust' },
    ],
    highlight: {
      summary: 'Route requests to multiple model providers through one gateway and track what each call costs.',
      category: 'Infrastructure / Rust',
    },
  },
  {
    title: 'Hoodtopia',
    description: 'Trace a purchase through checkout, shipping and a claim for a missing parcel.',
    links: [
      source('MarcusElwin/hoodtopia', 0),
      { label: 'Build notes', href: '/blog/three-agents-and-a-hoodie-a2a-across-the-purchase-lifecycle' },
    ],
  },
  {
    title: 'Multi-Agents-Team',
    description: 'Explore how different coordination patterns change the way a team of agents handles one task.',
    links: [
      source('MarcusElwin/multi-agents-team', 6),
      { label: 'Build notes', href: '/blog/i-built-a-multi-agent-harness-then-tested-iii' },
    ],
  },
  {
    title: 'Medium Converter',
    description: 'Convert Medium articles to Markdown, HTML or structured data with Python.',
    links: [source('MarcusElwin/medium-converter', 0)],
  },
  {
    title: 'NER with DSPy',
    description: 'Use DSPy to extract names and other entities from unstructured text.',
    links: [
      source('MarcusElwin/ner-dspy', 17),
      { label: 'Build notes', href: '/blog/ner-dspy' },
    ],
  },
  {
    title: 'AI Engineering Legal Agents',
    description: 'Experiments with planning, tool use and failure recovery in legal document workflows.',
    links: [source('MarcusElwin/ai-eng-sto-learnings-legal-agents', 10)],
  },
];
