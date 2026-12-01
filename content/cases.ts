export type RouteStep = {
  /** Short name of the step, e.g. "Deterministic Parser" */
  name: string;
  /** Tool or mechanism, e.g. "sqlglot and openpyxl" */
  tool: string;
  /** What happens at this step */
  detail: string;
};

export type CaseStudy = {
  slug: string;
  /** Short label used in cards, console and navigation */
  label: string;
  company: string;
  client?: string;
  role: string;
  location: string;
  period: string;
  title: string;
  /** One-sentence summary for cards and meta description */
  summary: string;
  problem: string;
  approach: string;
  results: { value: string; label: string }[];
  stack: string[];
  route: RouteStep[];
  note: string;
};

export const cases: CaseStudy[] = [
  {
    slug: "orange-synthetic-data",
    label: "Synthetic Test Data",
    company: "Orange",
    role: "Data & AI Intern",
    location: "Paris",
    period: "Mar – Sep 2026",
    title: "Synthetic Test Data for a Telecom Data Warehouse, from Days to Minutes",
    summary:
      "A production pipeline that turns Excel specs and SQL schemas into schema-compliant test data, up to 250M rows.",
    problem:
      "Testing data-warehouse export jobs needs realistic data that obeys every schema rule and business rule in the spec. An LLM agent was reading complex SQL schemas and Excel specs on every run: slow, costly, and liable to quietly guess wrong.",
    approach:
      "I split understanding from generation. Parsing and validating schemas and specs moved into deterministic, tested Python. The agent now works from a clean, typed description of each job, and the LLM is kept for the parts that need judgement.",
    results: [
      { value: "250M rows", label: "largest dataset generated" },
      { value: "Days to Minutes", label: "test-data turnaround" },
      { value: "In production", label: "deployed pipeline" },
    ],
    stack: ["Python", "LiteLLM", "OpenCode", "PostgreSQL", "sqlglot", "openpyxl", "Pydantic", "networkx", "SQLite"],
    route: [
      {
        name: "Specs and SQL Schemas",
        tool: "Excel job specs and SQL DDL",
        detail:
          "Inputs vary a lot: two job types (report exports and table builds) and many workbook layouts, with different sheet names, header wording and separators.",
      },
      {
        name: "Deterministic Parser",
        tool: "sqlglot and openpyxl",
        detail:
          "SQL DDL is parsed into a syntax tree, never with regex. Excel sheets are read with alias-based header matching, so one parser handles many template variants. It covers primary and foreign keys, composite constraints, identity and generated columns, indexes and partitioning.",
      },
      {
        name: "Typed Job Description",
        tool: "Pydantic models",
        detail:
          "Schema and spec land in one canonical, versioned JSON shape. Each business rule is classified (direct copy, conditional mapping, embedded SQL), and anything unrecognised is flagged for a human instead of guessed.",
      },
      {
        name: "Spec and Schema Check",
        tool: "Runs as a CI gate",
        detail:
          "Every column the spec references is checked against the real schema. On the first real spec it caught several fields pointing at columns that did not exist, in under a second and with no LLM call.",
      },
      {
        name: "Generation Order",
        tool: "FK dependency graph",
        detail:
          "Tables are sorted by their foreign keys so parents are generated before children and referential integrity holds by construction.",
      },
      {
        name: "Agentic Generation",
        tool: "OpenCode and prompt engineering",
        detail:
          "An autonomous workflow writes test cases and bulk data generators from the job description, with validation and human-approval gates before anything runs at scale.",
      },
      {
        name: "Validated Data",
        tool: "Up to 250M rows",
        detail:
          "Generated rows are loaded and checked against constraints before being handed over. Load tests reuse the same generators at volume.",
      },
    ],
    note: "Code is proprietary to Orange. I also drafted standardisation guidelines for spec authors, so new job specs need fewer parser changes.",
  },
  {
    slug: "whatsapp-rag-agent",
    label: "RAG Support Agent",
    company: "AI Partners",
    client: "A Business School",
    role: "AI Engineering Consultant Intern",
    location: "Paris",
    period: "Sep 2025 – Feb 2026",
    title: "A WhatsApp Admissions Assistant for a Business School, Answering in Seconds",
    summary:
      "A RAG agent on WhatsApp that answers admissions questions from the school’s own documents in under 5 seconds.",
    problem:
      "Prospective students asked the school’s admissions team the same questions over WhatsApp, about programmes, admissions and fees, and waited up to 24 hours for a reply.",
    approach:
      "I built two n8n pipelines. One keeps a knowledge base current: any document dropped in a shared Drive folder is automatically added to an OpenAI vector store. The other is a WhatsApp agent: a small, cheap model runs the conversation and memory, and calls a stronger model with file search only to retrieve grounded answers.",
    results: [
      { value: "85%+", label: "inquiry accuracy" },
      { value: "<5s", label: "reply time, down from 24 hours" },
      { value: "−60%", label: "LLM costs" },
    ],
    stack: ["n8n", "OpenAI Responses API", "File search", "GPT-4o", "GPT-4.1-mini", "WhatsApp Business API", "Google Drive"],
    route: [
      {
        name: "New Document",
        tool: "Google Drive folder",
        detail:
          "Brochures, programme and admissions information, and past conversations with the sales team go into one watched folder. n8n checks it every minute.",
      },
      {
        name: "Ingestion",
        tool: "OpenAI Files to vector store",
        detail:
          "Each new file is downloaded, uploaded to OpenAI and attached to the school’s vector store, so the knowledge base updates itself with no manual step.",
      },
      { name: "WhatsApp Message", tool: "Trigger", detail: "A prospective student’s message starts the retrieval agent." },
      {
        name: "Orchestrating Agent",
        tool: "GPT-4.1-mini with memory",
        detail:
          "A small model handles the conversation and conversation memory, and is instructed to always search the documents before answering.",
      },
      {
        name: "Grounded Retrieval",
        tool: "GPT-4o with file search",
        detail:
          "The search tool calls GPT-4o with file search over the vector store, returning the four most relevant passages. Only this step uses the larger model, which is where the 60% cost saving comes from.",
      },
      {
        name: "Reply",
        tool: "WhatsApp, under 5 seconds",
        detail:
          "A short answer grounded in the school’s own documents, sent back in the same chat. 100+ conversations a month at 85%+ accuracy.",
      },
    ],
    note: "Client code and data are confidential.",
  },
  {
    slug: "tiktok-virality-scoring",
    label: "TikTok Virality Scoring",
    company: "AI Partners",
    client: "L’Oréal",
    role: "AI Engineering Consultant Intern",
    location: "Paris",
    period: "2025",
    title: "Scoring TikTok Videos for a Beauty Brand with Vision Models",
    summary: "An analytics agent that scrapes TikTok, has Gemini judge each video, and scores virality from 0 to 100.",
    problem: "Evaluating TikTok content for hooks, visuals and brand safety was slow, manual work.",
    approach:
      "I built an analytics agent that scrapes videos, has a vision model assess each one, and computes a virality score, then cleans and syncs the results for the marketing team.",
    results: [
      { value: "100+", label: "videos analysed per run" },
      { value: "0–100", label: "virality score" },
      { value: "−75%", label: "manual evaluation time" },
    ],
    stack: ["n8n", "Apify", "Google Gemini", "JavaScript", "Google Sheets"],
    route: [
      { name: "Scrape", tool: "Apify", detail: "Collects 100+ TikTok videos per run." },
      { name: "Vision Analysis", tool: "Gemini", detail: "Assesses each video’s hook, visuals and brand safety." },
      { name: "Scoring Engine", tool: "JavaScript", detail: "Combines the signals into a 0–100 virality score." },
      {
        name: "Clean and Sync",
        tool: "Google Sheets",
        detail: "Deduplicates, cleans and syncs results, saving 75% of manual evaluation time.",
      },
    ],
    note: "Client code and data are confidential.",
  },
  {
    slug: "audit-automation",
    label: "Audit Automation",
    company: "AI Partners",
    role: "AI Engineering Consultant Intern",
    location: "Paris",
    period: "2025",
    title: "Automating an AI Audit, from Interview Recording to Client Slides",
    summary:
      "An 80-node workflow that drafts every audit deliverable, with consultants approving each stage in Slack.",
    problem:
      "AI Partners audits companies by interviewing each team. Turning every interview into a diagnostic report, then into scored pain points and a final presentation, meant hours of manual writing for consultants.",
    approach:
      "I built an 80-node n8n workflow that drafts every deliverable of the audit, while consultants approve each stage in Slack and correct drafts by commenting directly in Google Docs and Sheets. The agents read those comments and revise, so consultants edit instead of write.",
    results: [
      { value: "80%", label: "efficiency improvement" },
      { value: "80 nodes", label: "n8n workflow" },
      { value: "3", label: "human approval gates" },
    ],
    stack: ["n8n", "GPT-5.1", "GPT-4o", "GPT-4.1-mini", "Structured outputs", "Google Docs, Sheets and Slides APIs", "Apps Script", "Slack"],
    route: [
      {
        name: "Interview Recorded",
        tool: "Meeting transcript",
        detail: "When a meeting titled as a diagnostic ends, its transcript is saved to Google Docs automatically.",
      },
      {
        name: "Verbatims",
        tool: "GPT-4.1-mini",
        detail:
          "Direct quotes that capture pain points and frustrations are extracted into a running verbatims file per client.",
      },
      {
        name: "Consultant Context",
        tool: "Slack, human in the loop",
        detail:
          "The consultant is asked for context on the interview, which the agent may use to frame the report but not to invent facts.",
      },
      {
        name: "Diagnostic Report",
        tool: "GPT-5.1, house template",
        detail:
          "The report is written in the firm’s own structure (executive summary, scope, business constraints, improvement areas, next steps) into a copy of the template, with the improvement table built by Apps Script.",
      },
      {
        name: "Review Loop",
        tool: "Slack approval and Doc comments",
        detail:
          "The consultant approves or refuses in Slack. On refusal, the agent reads their Google Doc comments and rewrites the report until it is approved.",
      },
      {
        name: "Pain Points and Scores",
        tool: "GPT-4o, structured output",
        detail:
          "Pain points are extracted from the approved report, assigned to departments and each one scored with candidate AI solutions in a diagnostic sheet, which the consultant can also correct by comment.",
      },
      {
        name: "Client Slides",
        tool: "Slides API and GPT-4.1-mini",
        detail:
          "Once all interviews are in, a departmental synthesis (objective, key findings, directions) is written into a slide template and the deck link is emailed to the team.",
      },
    ],
    note: "Client code and data are confidential.",
  },
  {
    slug: "ai-agent-store",
    label: "AI Agent Store",
    company: "AI Partners",
    role: "AI Engineering Consultant Intern",
    location: "Paris",
    period: "2025",
    title: "A Full-Stack Store That Demos Four Business AI Agents",
    summary: "A Next.js and Supabase platform where prospective clients try four production-grade agents themselves.",
    problem:
      "AI Partners needed one place where prospective clients could try its business agents for themselves, rather than watch slides.",
    approach:
      "I designed and built a full-stack platform in Next.js and TypeScript, with Supabase as the backend and n8n running the long AI tasks behind webhooks. The architecture is modular, so a new agent plugs in without changing the platform.",
    results: [
      { value: "4", label: "production-grade agents" },
      { value: "1,600+ lines", label: "questionnaire engine" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "n8n"],
    route: [
      { name: "Agent Catalogue", tool: "Next.js and React", detail: "A shared component system and design framework for every agent page." },
      { name: "User Input", tool: "Questionnaire engine", detail: "A 1,600+ line engine that adapts its questions to each agent and user." },
      {
        name: "Webhook Pipeline",
        tool: "n8n",
        detail: "Requests trigger n8n workflows that can run long AI tasks without blocking the page.",
      },
      { name: "Data Layer", tool: "Supabase", detail: "Users, runs and results are stored in Supabase (Postgres)." },
      {
        name: "Outputs",
        tool: "Generated deliverables",
        detail: "For example a PowerPoint deck, or e-commerce content generated for several regions.",
      },
    ],
    note: "Code is proprietary to AI Partners.",
  },
  {
    slug: "client-workshops",
    label: "Client Workshops",
    company: "AI Partners",
    client: "EssilorLuxottica, Moët Hennessy, Club Med, Bouygues",
    role: "AI Engineering Consultant Intern",
    location: "Paris",
    period: "2025 – 2026",
    title: "Teaching Business Teams to Build Their Own AI Agents",
    summary:
      "Hands-on workshops for four large companies, taking teams from a business use case to a working agent design.",
    problem: "Large companies wanted their teams to move from AI curiosity to working automations for their own processes.",
    approach:
      "I delivered hands-on workshops for EssilorLuxottica, Moët Hennessy, Club Med and Bouygues, taking participants from a business use case to a working agent design.",
    results: [
      { value: "4", label: "corporate clients" },
      { value: "3", label: "tools taught: n8n, Copilot Studio and LLMs" },
    ],
    stack: ["n8n", "Copilot Studio", "LLMs", "RAG", "Agent design"],
    route: [
      { name: "Use Case", tool: "Business problem", detail: "Each team starts from a real process in their own company." },
      { name: "Trigger", tool: "What starts the agent", detail: "An email, a form, a schedule or a message." },
      { name: "Logic", tool: "Workflow steps", detail: "Branching, data lookups and tool calls in n8n or Copilot Studio." },
      { name: "RAG Context", tool: "Company knowledge", detail: "Which documents the agent should ground its answers in." },
      { name: "LLM Reasoning", tool: "Decision and output", detail: "What the model decides, and where a human stays in the loop." },
    ],
    note: "Workshop materials belong to AI Partners.",
  },
];

export function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}
