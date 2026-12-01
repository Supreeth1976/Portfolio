export const profile = {
  name: "Supreeth Shivakumar",
  first: "Supreeth",
  last: "Shivakumar",
  headline: "AI Engineer Heading into Tech & AI Consulting",
  status: "Open to Tech & AI Consulting Roles in 2027",
  email: "supreeth.shivakumar1012@gmail.com",
  schoolEmail: "supreeth.shivakumar@edhec.com",
  linkedin: "https://linkedin.com/in/supreeth-shivakumar-340a46240",
  cv: "/Supreeth_Shivakumar_CV.pdf",
  location: "France",
  languages: "English (C1), French (B1), Hindi and Kannada (native)",
};

export const metrics = [
  { value: "250M", label: "rows of synthetic test data from my production pipeline at Orange" },
  { value: "<5s", label: "reply time for a WhatsApp RAG agent, down from 24 hours" },
  { value: "80%", label: "efficiency gain on AI audits with an 80-node workflow" },
  { value: "4", label: "corporate clients trained to build their own AI agents" },
];

/** How I build: each principle is drawn from a real case study. */
export const principles = [
  {
    title: "Separate Understanding from Generation",
    text: "At Orange, an LLM was re-reading SQL schemas and Excel specs on every run and quietly guessing wrong. I moved parsing and validation into deterministic, tested Python and kept the model for the parts that need judgement.",
    caseSlug: "orange-synthetic-data",
    proof: "Caught broken spec fields in under a second, with no LLM call",
  },
  {
    title: "Spend the Big Model Only Where It Matters",
    text: "In the WhatsApp admissions agent, a small model runs the conversation and memory. The larger model is called only for grounded retrieval over the school’s documents.",
    caseSlug: "whatsapp-rag-agent",
    proof: "60% lower LLM costs at 85%+ accuracy",
  },
  {
    title: "Keep a Human at the Gates",
    text: "The audit workflow drafts every deliverable, but consultants approve each stage in Slack and correct drafts by commenting in Google Docs. The agent reads those comments and revises.",
    caseSlug: "audit-automation",
    proof: "80% efficiency gain with three approval gates",
  },
  {
    title: "Start from the Business Problem",
    text: "In client workshops, every team began from a real process in their own company before touching a tool. The best automation is the one a team understands and owns.",
    caseSlug: "client-workshops",
    proof: "EssilorLuxottica, Moët Hennessy, Club Med and Bouygues",
  },
];

export type Experience = {
  year: string;
  period: string;
  role: string;
  org: string;
  text: string;
  tags: string[];
  caseSlug?: string;
};

export const experience: Experience[] = [
  {
    year: "2026",
    period: "Mar – Sep 2026",
    role: "Data & AI Intern",
    org: "Orange, Paris",
    text: "Built and deployed a production pipeline that turns Excel job specs and SQL schemas into synthetic test data, up to 250M rows, cutting test-data turnaround from days to minutes.",
    tags: ["Python", "LiteLLM", "OpenCode", "PostgreSQL", "Pydantic"],
    caseSlug: "orange-synthetic-data",
  },
  {
    year: "2025",
    period: "Sep 2025 – Feb 2026",
    role: "AI Engineering Consultant Intern",
    org: "AI Partners, Paris",
    text: "Built client agents (a WhatsApp RAG assistant, TikTok scoring for L’Oréal, an end-to-end audit automation and an AI Agent Store) and ran AI workshops for EssilorLuxottica, Moët Hennessy, Club Med and Bouygues.",
    tags: ["n8n", "OpenAI", "Gemini", "Next.js", "Supabase"],
    caseSlug: "whatsapp-rag-agent",
  },
  {
    year: "2024",
    period: "Sep 2024 – May 2027",
    role: "Master in Management, then MSc in Data Analytics & AI",
    org: "EDHEC Business School, Nice and Lille",
    text: "A double degree pairing management with data and AI. Winner of the Orange Ethical AI Startup Challenge in 2025.",
    tags: ["Machine learning", "Statistical models", "Deep learning", "NLP"],
  },
  {
    year: "2020",
    period: "Aug 2020 – May 2024",
    role: "B.Tech in Computer Science Engineering",
    org: "PES University, Bangalore",
    text: "Specialisation in machine learning and data science. My capstone was a multimodal recipe model with 95% top-5 recall.",
    tags: ["PyTorch", "CNNs", "NLP"],
  },
];

export const projects = [
  {
    tag: "Winner, Orange Ethical AI Startup Challenge (EDHEC, 2025)",
    title: "Sphaera",
    sub: "Ethical Scores for Fashion",
    text: "A mobile app that reads a photo of a garment and returns a transparent score for labour, materials and emissions, using Hugging Face vision models and RAG pipelines. I also shaped the go-to-market: a consumer app plus a B2B API and data dashboards.",
    stack: ["Hugging Face", "RAG", "Computer vision", "Go-to-market"],
  },
  {
    tag: "Capstone, PES University (2024)",
    title: "Recipes from a Photo",
    sub: "Multimodal Deep Learning",
    text: "A model that predicts recipes from food images by combining a ResNet-18 CNN with NLP ingredient embeddings. It reached 95% top-5 recall on a dataset of 13,000+ images.",
    stack: ["PyTorch", "TorchVision", "ResNet-18", "NLP"],
  },
];

export const skills = [
  { h: "AI & GenAI", l: ["LLMs", "RAG", "AI agents", "Agentic workflows", "Prompt engineering", "Responsible AI"] },
  { h: "Platforms", l: ["OpenAI", "Gemini", "Claude", "Hugging Face", "LangChain", "LiteLLM", "OpenCode", "n8n", "Copilot Studio"] },
  { h: "Data Science", l: ["Machine learning", "Deep learning (CNNs)", "Statistical modelling", "PyTorch", "scikit-learn", "statsmodels", "pandas"] },
  { h: "Engineering", l: ["Python", "SQL", "JavaScript", "TypeScript", "Next.js", "React", "Java", "C", "Git"] },
  { h: "Data & Cloud", l: ["BigQuery", "PostgreSQL", "Supabase", "Azure", "ETL", "APIs", "Tableau", "Power BI"] },
  { h: "Consulting", l: ["Client workshops", "AI use-case discovery", "Solution design", "Go-to-market", "Agile"] },
];
