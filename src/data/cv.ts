import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// /assets is cached for a year. Refresh every download link when the PDF changes.
const resumePath = '/assets/resume_marcus.pdf';
const version = createHash('sha256').update(readFileSync('public' + resumePath)).digest('hex').slice(0, 12);
export const resumeUrl = resumePath + '?v=' + version;

const currentRole = {
  title: "Member of Technical Staff",
  company: "Legora",
  period: "August 2026 - Present",
  location: "Stockholm, Sweden",
  achievements: [
    "Contribute to Legora’s core agent harness and evaluation platform.",
  ],
};

// The CV, About page and profile terminal use the same current position.
export const cvData = {
  overview: {
    name: "Marcus Elwin",
    title: `${currentRole.title} at ${currentRole.company}`,
    tagline: "AI engineering and model evaluation",
    location: "Greater Stockholm Metropolitan Area",
    email: "marcus@elwin.com",
    linkedin: "linkedin.com/in/MarcusElwin",
    blog: "dswithmac.com",
    website: "umai-tech.com",
    summary:
      "I work on Legora’s core agent harness and evaluation platform. I’ve built tools for contract review, led AI at Kustom and developed credit models at Tink. My work combines controlled experiments, model backtesting and A/B testing to measure how AI systems perform in practice.",
    journey: `Data Scientist → Product Manager → AI Engineer → AI Lead → ${currentRole.title}`,
    core_expertise: [
      "Agent harnesses, tool use and model evaluation",
      "Experimental design, backtesting and A/B testing",
      "Production machine learning, MLOps and LLMOps",
      "Retrieval, language model fine-tuning and deep reinforcement learning",
      "Python, TypeScript, Rust, SQL, PyTorch and DuckDB",
      "Product discovery, technical leadership and mentoring",
    ],
    community: [
      { role: "Ambassador", organization: "Agentic AI Foundation", period: "June 2026 - Present" },
      { role: "Speaker", organization: "AgenticDevDays", period: "2026" },
      { role: "Mentor", organization: "Stockholm AI", period: "September 2024 - May 2025" },
    ],
    languages: {
      Swedish: "Native Speaker",
      English: "Native Speaker",
      French: "Limited Working Proficiency",
    },
  },
  experience: [
    currentRole,
    {
      title: "AI Lead",
      company: "Kustom (formerly Klarna Checkout)",
      period: "May 2025 - August 2026",
      location: "Stockholm, Sweden",
      achievements: [
        "Led AI strategy and delivery for checkout and agentic commerce with product teams, merchants and platform partners.",
        "Established evaluation frameworks and A/B tests for agents that reason across steps, select tools and recover from errors.",
        "Led AI-powered upsell initiatives on the order confirmation page.",
      ],
    },
    {
      title: "Lead AI Engineer",
      company: "Pocketlaw (now Miramis Technologies)",
      period: "November 2023 - May 2025",
      location: "Stockholm, Sweden",
      achievements: [
        "Joined as the first ML engineer and was promoted to Lead AI Engineer in December 2024.",
        "Built data pipelines, the PLAI document assistant, auto-tagging and agent-assisted contract review. Evaluated language models for legal workflows.",
        "Built PLarvis, an internal text-to-SQL tool, led AI strategy and ML operations, and mentored an AI engineer.",
      ],
    },
    {
      title: "Product Manager",
      company: "Tink",
      period: "January 2023 - November 2023",
      location: "Stockholm, Sweden",
      achievements: [
        "Owned the Income Check product: real-time income verification built with ML and open banking data (PSD2)",
        "Extended the income taxonomy from 5 to 21 categories and added account metadata for improved UX",
        "Product grew 20-30% MoM; ran product deep-dives and use-case mapping with customers across Europe",
        "Scoped and drove product discovery for future credit / risk products",
      ],
    },
    {
      title: "Data Scientist / Senior Data Scientist",
      company: "Tink",
      period: "April 2021 - January 2023",
      location: "Stockholm, Sweden",
      achievements: [
        "Built credit and risk products using machine learning, deep learning, and open banking data",
        "Fine-tuned BERT models and developed classifiers for income and risky transactions",
        "Developed credit scoring models and ran backtests with many clients",
        "Defined 'golden paths' for ML deployment on Vertex AI together with the platform team",
        "Tools: SageMaker (AWS), BigQuery (GCP), Python, Airflow, Kubernetes",
      ],
    },
    {
      title: "Data Scientist",
      company: "ICA Gruppen",
      period: "April 2019 - April 2021",
      location: "Solna, Sweden",
      achievements: [
        "Use cases across all ICA Gruppen companies: retail, banking, insurance, and pharmacy",
        "Helped grow the team from 3 to 8 FTEs — way-of-working, technical frameworks, recruiting, coaching",
        "Full lifecycle: MVP scoping, experimentation and modelling, A/B testing, productionizing ML models",
        "Use cases: churn prediction, demand forecasting, assortment optimization, workforce scheduling",
        "Tools: Python, PySpark, AirFlow, SQL",
      ],
    },
    {
      title: "Economic & Statistical Research Analyst / MSc Thesis",
      company: "Nasdaq",
      period: "October 2016 - March 2019",
      location: "Stockholm, Sweden",
      achievements: [
        "Started with part-time research and my MSc thesis, then joined full time as an analyst in July 2018.",
        "Applied statistical analysis and machine learning to market microstructure and high-frequency trading.",
        "Trained and evaluated DQN and PPO market makers in simulated Nasdaq Nordic markets against random policies.",
        "Commodities slide-deck automation in R; main tools SQL and R",
      ],
    },
  ],
  skills: {
    "ML Engineering & AI Systems": {
      level: 95,
      items: [
        "AI System Design",
        "Agent Architectures",
        "MLOps",
        "Production ML",
        "Deep reinforcement learning",
      ],
    },
    "LLMs, Agents & Harness Engineering": {
      level: 93,
      items: [
        "Claude",
        "ChatGPT",
        "Mistral",
        "Agent harnesses",
        "Model evaluation",
        "Tool Use",
        "Prompt Engineering",
      ],
    },
    "Programming": {
      level: 90,
      items: ["Python", "TypeScript", "Rust", "SQL", "R", "PyTorch", "DuckDB"],
    },
    "Evaluation & LLMOps": {
      level: 88,
      items: ["Experimental design", "Backtesting", "A/B testing", "DSPy", "Observability"],
    },
    "Product Management": {
      level: 85,
      items: ["Roadmaps", "Product Discovery", "Customer Deep-Dives"],
    },
    "RAG & Hybrid Search": {
      level: 84,
      items: ["Embeddings", "Vector Search", "Hybrid Retrieval"],
    },
    "Cloud & DevOps": {
      level: 82,
      items: ["GCP", "Azure", "AWS", "GitHub", "Docker", "Kubernetes"],
    },
  },
  education: [
    {
      degree: "Master of Science (M.Sc.)",
      field: "Machine Learning",
      school: "KTH Royal Institute of Technology",
      period: "2016 - 2018",
      location: "Stockholm, Sweden",
      thesis:
        "Simulating market maker behaviour using Deep Reinforcement Learning to understand market microstructure",
    },
    {
      degree: "Bachelor of Engineering (B.Eng.)",
      field: "Information & Communication Technology",
      school: "KTH Royal Institute of Technology",
      period: "2013 - 2016",
      location: "Stockholm, Sweden",
    },
    {
      degree: "Bachelor of Science (BSc)",
      field: "Business & Economics",
      school: "Stockholm University",
      period: "2015 - 2017",
      location: "Stockholm, Sweden",
    },
    {
      degree: "Exchange Student",
      field: "Computer and Information Sciences",
      school: "Institut national des Sciences appliquées de Lyon",
      period: "2015 - 2016",
      location: "Lyon, France",
    },
  ],
  projects: [
    {
      name: "Kleene",
      link: "github.com/MarcusElwin/kleene",
      description:
        "Built a Rust and DuckDB harness that turns CallSQL into model calls, subagents and tool runs. Compared three agent modes on the same tasks, tracking success, cost, tokens and runtime.",
    },
    {
      name: "redline-llm",
      link: "github.com/MarcusElwin/redline-llm",
      description:
        "Built a research prototype to compare local adapters with an API baseline for legal redlining. Evaluated semantic similarity, edit similarity and clause preservation for each sample.",
    },
    {
      name: "iii — Go SDK Contributions",
      link: "github.com/iii-hq/iii",
      description:
        "Open-source contributor to iii, a source-available agent infrastructure engine (~17k stars) — Go SDK work alongside the Node, Python, and Rust SDKs, including connection-scoped reply routing",
    },
    {
      name: "Aura — Agentic LLM Gateway in Rust",
      link: "github.com/UmaiTech/aura-llm-gateway",
      description:
        "Open-source agentic LLM gateway written in Rust — unified provider routing, streaming, and observability for LLM traffic",
    },
    {
      name: "Multi-Agents-Team",
      link: "github.com/MarcusElwin/multi-agents-team",
      demo: "mat.umai-tech.com",
      description:
        "Next.js playground for nine multi-agent coordination patterns — orchestrated, debate, blackboard, market, swarm — with a hand-rolled AI SDK harness and an iii engine backend",
    },
    {
      name: "NER using DSPy",
      link: "github.com/MarcusElwin/ner-dspy",
      description:
        "Open-source project demonstrating advanced evaluation frameworks and prompt optimisation using DSPy — directly applicable to building scalable AI evaluation infrastructure",
    },
    {
      name: "AI Engineering: Legal Agents",
      link: "github.com/MarcusElwin",
      description:
        "Research project exploring LLMs and AI agents for complex document processing — tool use, planning loops, and failure recovery",
    },
    {
      name: "Agentic Commerce Analysis",
      link: "umai-tech.com",
      description:
        "Thought leadership on building reliable, user-trusted agent systems in production — agentic commerce, the dawn of a new AI-driven era for e-commerce",
    },
  ],
};
