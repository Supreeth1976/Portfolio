/**
 * Knowledge for the "Ask" box. Every answer is written from the CV and case studies.
 * Matching is local and free (no LLM): see lib/match.ts. To switch to a real LLM later,
 * these answers and content/cases.ts become the model's context.
 */
export type QA = {
  id: string;
  /** Suggested question shown as a chip (optional) */
  q?: string;
  /** Words and phrases that point to this answer. Multi-word phrases weigh more. */
  keys: string[];
  a: string;
  link?: { href: string; label: string };
};

export const qa: QA[] = [
  {
    id: "about",
    q: "Who are you, in one line?",
    keys: ["who are you", "about you", "yourself", "introduce", "summary", "background", "tell me about"],
    a: "I’m an AI engineer with a computer science engineering degree from Bangalore and a double degree at EDHEC (management, then data analytics and AI). I’ve shipped LLM pipelines, RAG systems and agents at Orange and AI Partners, and I’m heading into tech and AI consulting.",
  },
  {
    id: "orange",
    q: "What did you build at Orange?",
    keys: ["orange", "synthetic", "test data", "250", "data warehouse", "ddl", "sqlglot", "telecom"],
    a: "A production Python pipeline that turns Excel job specs and SQL schemas into schema-compliant synthetic test data, up to 250M rows. I moved schema and spec parsing into deterministic, validated code and kept the LLM agent for writing test cases and data generators. Test-data turnaround went from days to minutes.",
    link: { href: "/work/orange-synthetic-data", label: "Replay the Orange case" },
  },
  {
    id: "ai-partners",
    q: "What did you do at AI Partners?",
    keys: ["ai partners", "partners", "consultant intern", "consulting internship"],
    a: "Five things: a WhatsApp RAG support agent (85%+ accuracy, replies in under 5 seconds), a TikTok virality-scoring agent for L’Oréal, an 80-node audit workflow that turns interview transcripts into reports, scored pain points and client slides, a full-stack AI Agent Store in Next.js and Supabase, and AI workshops for four corporate clients.",
  },
  {
    id: "rag",
    keys: ["rag", "whatsapp", "retrieval", "vector", "admissions", "support agent", "chatbot", "file search"],
    a: "For a business school, I built two n8n pipelines: one keeps an OpenAI vector store in sync with a shared Drive folder, the other is a WhatsApp agent. A small model runs the conversation and calls GPT-4o with file search only to retrieve grounded answers. Replies dropped from 24 hours to under 5 seconds, at 85%+ accuracy.",
    link: { href: "/work/whatsapp-rag-agent", label: "Replay the RAG agent" },
  },
  {
    id: "cost",
    keys: ["cost", "cheap", "expensive", "budget", "token", "60", "optimi"],
    a: "I route work to the cheapest model that can do it. In the WhatsApp agent, GPT-4.1-mini handles conversation and memory and GPT-4o is only called for retrieval, which cut LLM costs by 60% without losing accuracy.",
    link: { href: "/work/whatsapp-rag-agent", label: "See how the routing works" },
  },
  {
    id: "tiktok",
    keys: ["tiktok", "oreal", "l'oreal", "loreal", "virality", "gemini", "vision", "video"],
    a: "For L’Oréal, I built an analytics agent that scrapes 100+ TikTok videos per run with Apify, has Gemini vision models assess hooks, visuals and brand safety, and computes a 0–100 virality score. Cleaning and syncing to Google Sheets saved 75% of manual evaluation time.",
    link: { href: "/work/tiktok-virality-scoring", label: "Replay the TikTok agent" },
  },
  {
    id: "audit",
    keys: ["audit", "diagnostic", "interview", "slides", "report", "80 node", "slack", "human in the loop"],
    a: "An 80-node n8n workflow that turns audit interview transcripts into a diagnostic report, scored pain points and a client slide deck. Consultants approve each stage in Slack and correct drafts by commenting in Google Docs; the agent reads the comments and revises. 80% efficiency gain.",
    link: { href: "/work/audit-automation", label: "Replay the audit workflow" },
  },
  {
    id: "store",
    keys: ["agent store", "store", "next.js", "nextjs", "supabase", "full stack", "fullstack", "frontend", "react"],
    a: "A full-stack platform in Next.js, TypeScript and Supabase where prospective clients try four business AI agents themselves. n8n runs the long AI tasks behind webhooks, and a 1,600+ line questionnaire engine adapts to each agent.",
    link: { href: "/work/ai-agent-store", label: "Replay the Agent Store" },
  },
  {
    id: "workshops",
    q: "Do you have client-facing experience?",
    keys: ["client", "workshop", "facing", "stakeholder", "train", "teach", "essilor", "moet", "club med", "bouygues", "present"],
    a: "Yes. At AI Partners I ran AI automation workshops for EssilorLuxottica, Moët Hennessy, Club Med and Bouygues, taking business teams from a real use case in their company to a working agent design in n8n and Copilot Studio.",
    link: { href: "/work/client-workshops", label: "See the workshop format" },
  },
  {
    id: "reliability",
    keys: ["hallucinat", "reliab", "accura", "trust", "guardrail", "valid", "production", "quality", "evaluat"],
    a: "I keep the model away from anything that can be checked deterministically. At Orange, schemas and specs are parsed and validated in tested Python, unknown rules are flagged for a human instead of guessed, and nothing runs at scale without validation and approval gates.",
    link: { href: "/work/orange-synthetic-data", label: "See the validation steps" },
  },
  {
    id: "sphaera",
    keys: ["sphaera", "startup", "challenge", "fashion", "ethical", "win", "competition", "award"],
    a: "Sphaera won the Orange Ethical AI Startup Challenge at EDHEC in 2025. It’s an app that reads a photo of a garment and returns a transparent score for labour, materials and emissions, using Hugging Face vision models and RAG. I defined the value proposition and go-to-market: a consumer app plus a B2B API and dashboards.",
  },
  {
    id: "recipe",
    keys: ["recipe", "capstone", "resnet", "cnn", "food", "image", "deep learning", "pytorch", "computer vision"],
    a: "My B.Tech capstone: a multimodal model that predicts recipes from food photos, combining a ResNet-18 CNN with NLP ingredient embeddings. It reached 95% top-5 recall on 13,000+ images.",
  },
  {
    id: "education",
    keys: ["education", "degree", "edhec", "study", "master", "msc", "university", "pes", "school", "graduat"],
    a: "B.Tech in Computer Science Engineering at PES University, Bangalore (2020–2024, specialising in machine learning and data science), then a double degree at EDHEC: Master in Management in Nice, then an MSc in Data Analytics and AI in Lille, finishing in May 2027.",
  },
  {
    id: "skills",
    q: "What's your strongest technical skill?",
    keys: ["skill", "strong", "technical", "best at", "stack", "tools", "python", "language", "tech", "good at"],
    a: "Building LLM systems that hold up in production: RAG pipelines, agents, and the deterministic code around them (parsing, validation, cost control). Day to day that’s Python and SQL, with OpenAI, Gemini, Claude, LiteLLM and n8n, plus Next.js and Supabase when a project needs a front end.",
  },
  {
    id: "consulting",
    q: "Why consulting and not pure engineering?",
    keys: ["why consult", "consulting", "why not engineer", "career", "goal", "future", "why"],
    a: "The part I enjoy most comes before the code: understanding a business problem and deciding where AI genuinely helps, and where plain reliable software is the better answer. My double degree pairs management with data and AI for exactly that.",
  },
  {
    id: "availability",
    q: "When are you available?",
    keys: ["available", "availability", "start", "when", "date", "hire", "hiring", "join", "open to"],
    a: "I finish at EDHEC in May 2027 and I’m looking for tech and AI consulting roles from then. The easiest way to reach me is supreeth.shivakumar1012@gmail.com.",
  },
  {
    id: "languages",
    keys: ["speak", "french", "english", "hindi", "kannada", "languages", "language skills"],
    a: "English (C1, IELTS 8.0), French (B1), and Hindi and Kannada (native).",
  },
  {
    id: "location",
    keys: ["where", "based", "location", "live", "paris", "france", "relocat", "remote"],
    a: "I’m based in France, studying at EDHEC (Nice, then Lille) after internships in Paris. For anything about location or arrangements, email me and I’ll answer directly.",
  },
  {
    id: "outside",
    keys: ["hobby", "hobbies", "outside", "free time", "sport", "hockey", "piano", "music", "volunteer", "personal"],
    a: "I played state-level field hockey for Karnataka, I’ve taught physics and chemistry to visually impaired high-school students as a volunteer, and I play piano (Trinity Grade 5 with distinction).",
  },
  {
    id: "contact",
    keys: ["contact", "email", "reach", "linkedin", "phone", "talk", "call", "cv", "resume"],
    a: "Email supreeth.shivakumar1012@gmail.com or find me on LinkedIn. My CV is one click away in the header.",
  },
];

export const greeting =
  "Hi, I’m Supreeth. Ask about my projects, how I build AI systems, or when I’m available. Answers come from my CV and case studies.";

export const fallback =
  "I don’t have a written answer for that yet. Try one of the suggestions, or email me at supreeth.shivakumar1012@gmail.com and I’ll reply personally.";
