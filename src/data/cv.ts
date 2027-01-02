// Render the full CV and the About terminal from one snapshot.
export const cvData = {
  overview: {
    name: "Marcus Elwin",
    title: "AI Lead @ Kustom (fmr. Klarna Checkout)",
    tagline: "building scalable AI solutions for bold brands",
    location: "Greater Stockholm Metropolitan Area",
    email: "marcus@elwin.com",
    linkedin: "linkedin.com/in/MarcusElwin",
    blog: "dswithmac.com",
    website: "umai-tech.com",
    summary:
      "AI Engineer & Product Leader with broad experience from FinTech, Retail and Legal Tech. My strengths are LLMs, agentic systems and MLOps. I enjoy building AI from zero-to-one and driving projects end-to-end.",
    journey: "Data Scientist → Product Manager → AI Engineer → AI Lead",
    core_expertise: [
      "ML Engineering & AI Systems",
      "LLMs, Agents & Harness Engineering",
      "Evaluation & LLMOps",
      "RAG & Hybrid Search",
      "Python, TypeScript, PyTorch",
      "Product Management",
      "Cloud (GCP, Azure, AWS) & DevOps (GitHub, Docker, K8s)",
    ],
    languages: {
      Swedish: "Native Speaker",
      English: "Native Speaker",
      French: "Limited Working Proficiency",
    },
  },
  experience: [
    {
      title: "AI Lead",
      company: "Kustom (fmr. Klarna Checkout)",
      period: "May 2025 - Present",
      location: "Stockholm, Sweden",
      achievements: [
        "Own end-to-end AI strategy, roadmap, and delivery for agentic commerce across Europe's leading checkout platform (24,000+ businesses)",
        "Architect agent-based systems with multi-step reasoning, tool selection, and graceful error recovery",
        "Establish quality bars using evaluation frameworks and A/B testing",
        "Key initiative: AI-powered upsell on the confirmation page — incremental revenue at the highest-intent moment",
        "Collaborate with platform partners and merchants to define use cases, co-design solutions, and drive network-wide adoption",
      ],
    },
    {
      title: "Lead AI Engineer",
      company: "Miramis Technologies (fmr. Pocketlaw)",
      period: "November 2023 - May 2025",
      location: "Stockholm, Sweden",
      achievements: [
        "First AI & data hire — pioneered AI and data initiatives across the company",
        "Designed scalable data pipelines and established data-driven workflows",
        "Built LLM-powered features: PLAI document assistant, AI auto-tagging, and an agentic contract review tool",
        "Created internal Text2SQL tool 'PLarvis' for analytics",
        "Owned the AI strategy and mentored a growing AI team (1 FTE)",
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
      title: "Senior Data Scientist",
      company: "Tink",
      period: "April 2021 - January 2023",
      location: "Stockholm, Sweden",
      achievements: [
        "Built credit and risk products using machine learning, deep learning, and open banking data",
        "Income classification and risky-transaction classification as predictive features for credit risk modelling",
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
      title: "Economic & Statistical Research Analyst",
      company: "Nasdaq",
      period: "October 2016 - March 2019",
      location: "Stockholm, Sweden",
      achievements: [
        "Quantitative analysis, data science, business intelligence, and market microstructure research",
        "High-frequency trading classification and clustering",
        "EXSIM: reinforcement-learning exchange simulator",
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
      ],
    },
    "LLMs, Agents & Harness Engineering": {
      level: 93,
      items: [
        "Claude",
        "ChatGPT",
        "Mistral",
        "Agentic Systems",
        "Tool Use",
        "Prompt Engineering",
      ],
    },
    "Programming": {
      level: 90,
      items: ["Python", "TypeScript", "PyTorch", "SQL", "R"],
    },
    "Evaluation & LLMOps": {
      level: 88,
      items: ["Evaluation Frameworks", "A/B Testing", "DSPy", "Observability"],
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
      field: "IT Engineering",
      school: "KTH Royal Institute of Technology",
      period: "2013 - 2016",
      location: "Stockholm, Sweden",
    },
    {
      degree: "Bachelor's degree",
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
