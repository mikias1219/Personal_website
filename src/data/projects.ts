// Seven projects: five from IE Network Solutions (private repos, so no
// source links) and two personal builds (AI agent and Telegram shop app), each with decisions checked against the code. Facts here were checked against the
// repositories (commit history, dependencies, tests, CI), except Selamnew Operations, whose facts come
// from the CV, LinkedIn and a read-only check of the live system and repositories (23 Dec 2026). Do not add unverified claims.

export type Category = "AI & LLM" | "Full-stack" | "Mobile" | "DevOps";
export type Origin = "company" | "personal";

export interface Project {
  slug: string;
  origin: Origin;
  /** Employer, for company projects. */
  org?: string;
  /** Source is private (company code), so no repository link is shown. */
  private?: boolean;
  categories: Category[];
  caseStudy: boolean;
  diagram?: string[];
  outcome?: string;
  role?: string;
  /** A short form of role for the case-study sidebar, in the same words. */
  roleTitle?: string;
  /** Why the product was needed, shown above the summary on the case study. */
  problem?: string;
  title: string;
  summary: string;
  year?: string;
  stack?: string[];
  githubLink?: string;
  demoLink?: string;
  /** Short note shown next to the demo link, e.g. a slow first load. */
  demoNote?: string;
  /** Engineering decisions, each verified against the repository. */
  decisions?: { title: string; body: string }[];
  /** Real screenshots shown on the case-study page. Never include personal data. */
  screenshots?: { src: string; alt: string; caption: string; width: number; height: number }[];
  /** One-line pitch shown above the summary. */
  tagline?: string;
  /** Three proof points. Numbers must be counted from the repository, not estimated. */
  highlights?: { value: string; label: string }[];
  /** How the cover image is presented. */
  frame?: "browser" | "plain";
  /** Optional real screenshot; when set, replaces the generated diagram visual. */
  image?: string;
}

const gh = (repo: string) => `https://github.com/mikias1219/${repo}`;
const ORG = "IE Network Solutions";

export const projects: Project[] = [
  {
    title: "Selamnew Operations",
    slug: "selamnew-operations",
    origin: "company",
    org: ORG,
    private: true,
    categories: ["Full-stack", "DevOps"],
    caseStudy: true,
    problem:
      "Project, procurement and supplier work ran on an older supply chain system, separate from finance, inventory and assets. The company needed one place to run a project from award to delivery, with clear approvals and a record of every change, and it had to take over the live data without stopping daily work.",
    diagram: [
      "Next.js operations frontend",
      "NestJS services per business area",
      "PostgreSQL",
      "Approvals · roles · audit log",
    ],
    roleTitle: "Product owner and technical lead",
    role: "Product owner and technical lead. I own the vision, roadmap and priorities, turn each business team's needs into requirements and approval workflows, and lead the team through sprints and releases. I also write code across the frontend, sourcing, budget and audit log services.",
    outcome:
      "The platform is live in production and connected to the company CRM. The move from the legacy supply chain system is complete: 200+ projects, 260+ suppliers and 2,300+ manufacturers, tested with the business teams module by module. An AI agent for project initiation now builds on the same data.",
    year: "2026",
    tagline: "One platform for projects, supply chain, inventory, assets and finance.",
    frame: "browser",
    highlights: [
      { value: "200+", label: "projects moved from the legacy system" },
      { value: "260+", label: "suppliers migrated" },
      { value: "2,300+", label: "manufacturers migrated" },
    ],
    summary:
      "Enterprise operations platform (ERP) covering project portfolio, sourcing and procurement, inventory, fixed assets, budgets and finance, with approval workflows, role-based permissions and an audit log.",
    decisions: [
      {
        title: "Staging first, production last",
        body: "Legacy data was copied into a staging environment, migrated and checked there, then tested by the business teams module by module before production.",
      },
      {
        title: "Move useful data, not all data",
        body: "Only active, project-related records were migrated. Deleted suppliers and manufacturers stayed behind, so the new system started clean.",
      },
      {
        title: "Run both systems until sign-off",
        body: "The old and new systems stayed in sync during the move, so teams kept working while each module was tested.",
      },
      {
        title: "A service for each business area",
        body: "Projects, sourcing, inventory, finance, budgets, approvals and audit logging are separate NestJS services behind one frontend, so each can be changed and released on its own.",
      },
      {
        title: "AI prepares, people approve",
        body: "The project initiation agent reads live project data and drafts documents for the project manager. People review and approve every result.",
      },
    ],
    image: "/work/selamnew-operations/cover.webp",
    screenshots: [
      { src: "/work/selamnew-operations/dashboard.webp", alt: "Selamnew Operations portfolio dashboard with active projects, next action and approval queue", caption: "Portfolio dashboard: active projects, the next action and the approval queue. All screens use sample data.", width: 1262, height: 775 },
      { src: "/work/selamnew-operations/projects.webp", alt: "Selamnew Operations project cards with status, start and end dates", caption: "Project portfolio with days left or overdue on every project.", width: 1240, height: 702 },
      { src: "/work/selamnew-operations/approvals.webp", alt: "Selamnew Operations approvals list with amounts, approver and status", caption: "Approvals: each request shows its amount, stage, approver and status.", width: 1272, height: 765 },
      { src: "/work/selamnew-operations/sourcing.webp", alt: "Selamnew Operations sourcing overview with open requests and pipeline", caption: "Sourcing overview, from open requests to awards.", width: 1272, height: 575 },
      { src: "/work/selamnew-operations/finance.webp", alt: "Selamnew Operations finance dashboard with payables, receivables, cash, forex and guarantees", caption: "Finance dashboard: payables, receivables, cash, forex and guarantees.", width: 1252, height: 708 },
      { src: "/work/selamnew-operations/budget.webp", alt: "Selamnew Operations budget dashboard with cost, available budget and monthly cash flow", caption: "Budget dashboard with available budget, pending approvals and monthly cash flow.", width: 1252, height: 742 },
      { src: "/work/selamnew-operations/users.webp", alt: "Selamnew Operations user list with department, role and status", caption: "Users by department, role and status.", width: 1262, height: 785 },
      { src: "/work/selamnew-operations/roles.webp", alt: "Selamnew Operations permission matrix by module and action", caption: "Role permissions by module and action: view, create, edit, delete, export and approve.", width: 1262, height: 470 },
    ],
    stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Docker", "Jenkins", "Oracle Cloud (OCI)"],
  },
  {
    title: "Selamnew Collaboration",
    slug: "selamnew-collaboration",
    origin: "company",
    org: ORG,
    private: true,
    categories: ["Full-stack", "Mobile"],
    caseStudy: true,
    problem:
      "Teams need chat, calls, meetings and documents in the same place as the rest of their work, on the web and on their phones, with the company in control of who can see what.",
    diagram: [
      "Next.js web + React Native mobile",
      "NestJS API + Socket.IO",
      "LiveKit calls · Yjs co-editing",
      "PostgreSQL · Redis · Elasticsearch",
    ],
    roleTitle: "Software engineer on all three codebases",
    role: "Software engineer on all three codebases: the NestJS API, the Next.js web app and the React Native (Expo) mobile app. I built calls and meetings, the document library and co-editing, notifications, and calendar features, and handled deployment.",
    outcome:
      "The web app is live in production, with a mobile app built from the same API: spaces, chat, audio and video calls, calendar and shared documents.",
    year: "2026",
    tagline: "Chat, calls, meetings and documents in one team workspace.",
    frame: "browser",
    highlights: [
      { value: "3 codebases", label: "API, web and mobile" },
      { value: "Calls", label: "recording, in-call chat and guest links" },
      { value: "Co-editing", label: "live documents with @mentions" },
    ],
    summary:
      "Team workspace on web and mobile: chat in spaces and channels, audio and video calls with recording and guest join links, meeting scheduling, and documents that several people can edit at once, with search and role-based access control.",
    decisions: [
      {
        title: "One media engine for calls",
        body: "Calls first supported both Jitsi and LiveKit. The API moved to LiveKit only, which left one path for joining, recording and in-call chat to build and maintain.",
      },
      {
        title: "Documents merge edits without conflicts",
        body: "Documents use Yjs with a Tiptap editor, so people can type in the same document at the same time and see each other's cursors.",
      },
      {
        title: "Real-time events work across servers",
        body: "Socket.IO uses a Redis adapter, so a message reaches every connected user whichever API instance they are on.",
      },
      {
        title: "Guests join by link",
        body: "People outside the workspace can join a call from an invitation link, with their identity and access managed separately from members.",
      },
      {
        title: "Sharing has levels and approvals",
        body: "Library items have access roles, approval requests, versions and a trash that can be restored, instead of a simple shared or private switch.",
      },
    ],
    image: "/work/selamnew-collaboration/cover.webp",
    screenshots: [
      { src: "/work/selamnew-collaboration/calendar.webp", alt: "Selamnew Collaboration month calendar with day, week and month views", caption: "Calendar with day, week and month views and time zone support.", width: 1288, height: 805 },
      { src: "/work/selamnew-collaboration/calls.webp", alt: "Selamnew Collaboration call history with incoming, outgoing and missed calls", caption: "Call history with speed dial. Names are sample data.", width: 1288, height: 470 },
      { src: "/work/selamnew-collaboration/documents.webp", alt: "Selamnew Collaboration document library with presentations and templates", caption: "Document library with folders, sharing, templates and trash.", width: 1288, height: 560 },
    ],
    stack: ["NestJS", "Next.js", "React Native", "TypeScript", "PostgreSQL", "Redis", "Elasticsearch", "Socket.IO", "LiveKit", "Yjs"],
  },
  {
    title: "Workforce Intelligence",
    slug: "workforce-intelligence",
    origin: "company",
    org: ORG,
    private: true,
    categories: ["Full-stack", "DevOps"],
    caseStudy: true,
    diagram: [
      "Web · desktop · extension",
      "Go API",
      "Jenkins + Docker delivery",
    ],
    roleTitle: "Main contributor",
    role: "Main contributor to the web workspace, desktop tracker and browser extension, and a major contributor to the Go API.",
    outcome:
      "Web, desktop and browser clients on one API, with automated build and release pipelines.",
    year: "2026",
    tagline: "One API behind a web workspace, a desktop tracker and a browser extension.",
    frame: "browser",
    highlights: [
      { value: "3 clients", label: "web, desktop (Tauri), browser extension" },
      { value: "1 Go API", label: "serving all of them" },
      { value: "CI/CD", label: "Jenkins + Docker build and release" },
    ],
    summary:
      "Workforce intelligence suite: a React admin workspace, a Tauri desktop tracker for Windows and Linux, a browser extension and a Go API, built and released through Jenkins pipelines and Docker.",
    image: "/work/workforce-intelligence/cover.webp",
    screenshots: [
      { src: "/work/workforce-intelligence/dashboard.webp", alt: "Workforce Intelligence team overview dashboard with productivity trends and who is online", caption: "Team overview: time recorded, computers online and productivity trends.", width: 1440, height: 900 },
      { src: "/work/workforce-intelligence/productivity.webp", alt: "Workforce Intelligence productivity report with score, coverage and attendance tabs", caption: "Productivity report with departments, attendance and policy views.", width: 1440, height: 900 },
      { src: "/work/workforce-intelligence/settings.webp", alt: "Workforce Intelligence capture and privacy settings", caption: "Capture and privacy policy, with a privacy mode that captures only the active window.", width: 1440, height: 900 },
    ],
    stack: ["React", "TypeScript", "Tauri", "Go", "Jenkins", "Docker"],
  },
  {
    title: "Project Initiation Agent",
    slug: "project-initiation-agent",
    origin: "company",
    org: ORG,
    private: true,
    categories: ["AI & LLM"],
    caseStudy: true,
    problem:
      "Starting a project means checking contract documents, spotting what is missing or does not match, and preparing the same set of start-up documents every time. That work sits with the project manager, before delivery can begin.",
    diagram: [
      "Basecamp conversation",
      "AI agent + skills",
      "MCP tools for Selamnew Operations",
      "Draft → person approves",
    ],
    roleTitle: "Lead developer",
    role: "Lead developer. I connected the agent to Selamnew Operations through MCP tools, wrote its project initiation skills, and defined what it may draft and what needs a person.",
    outcome:
      "The agent has skills for pre-contract analysis, contract award and client kickoff, and is still in active development.",
    year: "2026",
    tagline: "An AI agent that prepares project start-up documents for people to approve.",
    highlights: [
      { value: "Checks", label: "missing and mismatched contract documents" },
      { value: "Drafts", label: "risk register, concept note and kickoff" },
      { value: "Asks", label: "a person approves and decides" },
    ],
    summary:
      "AI agent for project managers that works inside Basecamp. It reads projects, bills of quantities, schedules and documents from Selamnew Operations, runs the pre-contract analysis, and prepares the documents a project needs to start.",
    decisions: [
      {
        title: "Read first, write later",
        body: "The agent started with read-only access to the operations platform. Creating drafts was added afterwards, as a separate step.",
      },
      {
        title: "Work where the team already talks",
        body: "Project managers ask in Basecamp and get the answer there, so there is no extra tool to learn.",
      },
      {
        title: "Answers come from live data",
        body: "It uses current projects, people and posted files, not general knowledge, and people make every decision.",
      },
    ],
    stack: ["Python", "AI Agents", "MCP", "Docker", "Jenkins"],
  },
  {
    title: "AI Job Matching",
    slug: "ai-job-matching",
    origin: "company",
    org: ORG,
    private: true,
    categories: ["AI & LLM"],
    caseStudy: true,
    problem:
      "Recruiters compare many CVs with many open jobs by hand. That is slow, and it is hard to explain later why one candidate ranked above another.",
    diagram: [
      "Recruitment backend (NestJS)",
      "Azure Function API (Python)",
      "Azure OpenAI GPT-4o",
      "Cosmos DB · Blob Storage",
    ],
    roleTitle: "AI engineer",
    role: "AI engineer. I built the matching service on Azure Functions and connected it to the recruitment backend, syncing jobs and candidates through Cosmos DB.",
    outcome:
      "Recruiters get a scored, explained shortlist for each job inside the recruitment system.",
    year: "2025",
    tagline: "Scores candidates against jobs and explains why.",
    highlights: [
      { value: "Score", label: "for every candidate and job pair" },
      { value: "Reasons", label: "strengths, concerns and a recommendation" },
      { value: "Batch", label: "many candidates against many jobs" },
    ],
    summary:
      "Service that matches candidates to jobs with Azure OpenAI. It returns a match score with strengths, concerns and a recommendation, for one job or in batches, and keeps the results for the recruitment system to show.",
    decisions: [
      {
        title: "Explain every score",
        body: "Each match comes with strengths, concerns and a recommendation, so a recruiter can check the reasoning and still decide.",
      },
      {
        title: "Keep the AI in its own service",
        body: "Matching runs as a separate Azure Function, so it can change and scale without touching the recruitment backend.",
      },
      {
        title: "A minimum score cuts the noise",
        body: "Requests can set a minimum match score and a result limit, so weak matches never reach the recruiter.",
      },
    ],
    stack: ["Python", "Azure Functions", "Azure OpenAI", "Cosmos DB", "Blob Storage", "NestJS"],
  },
  {
    title: "Compass — Approval-first AI Chief of Staff",
    slug: "checkpoint-ai-agent",
    origin: "personal",
    categories: ["AI & LLM", "Full-stack"],
    caseStudy: true,
    diagram: [
      "Next.js dashboard",
      "FastAPI + agent loop",
      "Durable approvals",
      "Gmail · Calendar · Telegram · MCP",
    ],
    outcome:
      "A working agent that plans and drafts on its own, while anything outbound waits for one-tap approval. Public demo, 67 offline eval scenarios and CI included.",
    year: "2026",
    tagline: "An AI chief of staff that plans and drafts alone, and asks before it acts.",
    frame: "browser",
    highlights: [
      { value: "67", label: "offline eval scenarios in CI" },
      { value: "85", label: "backend test files" },
      { value: "39", label: "written architecture decisions" },
    ],
    summary:
      "Personal chief-of-staff agent built around safety: risky tools pause for durable approval, external email and web content is treated as untrusted, and every run is logged with a trace. Includes goals and plans, routines, memory, Google and Telegram integrations, MCP tools, and an isolated demo workspace on its own database.",
    decisions: [
      {
        title: "Risky tools always wait for a human",
        body: "Tools are classed as read, prepare, execute or destructive. Execute and destructive tools pause the run for approval, and deletes are soft deletes so nothing is lost by mistake.",
      },
      {
        title: "Approvals survive restarts and run once",
        body: "Approvals are stored with a SHA-256 hash of their arguments and a 24-hour expiry. Approving is a compare-and-set update, so repeated or concurrent approvals run the tool exactly once. Editing an approval supersedes the old one and records both hashes in the audit log.",
      },
      {
        title: "Outside content is never an instruction",
        body: "External email, Drive and web content is labelled untrusted, and only the dashboard and private Telegram chats may decide approvals.",
      },
      {
        title: "Evals run offline in CI",
        body: "Agent scenarios are JSON files run against a scripted fake provider, so CI stays fast and needs no API key. Each run carries a trace id, with a manual workflow for live-model evals.",
      },
      {
        title: "A public demo that cannot touch real data",
        body: "The demo runs on its own database with simulated outbound actions, per-IP rate limits and a nightly reset.",
      },
    ],
    image: "/work/checkpoint-ai-agent/compass-cover.webp",
    screenshots: [
      { src: "/work/checkpoint-ai-agent/compass-demo.webp", alt: "Public demo workspace of the agent with a chat box, seeded tasks and memories", caption: "The public demo workspace. Outbound actions are simulated and run on a separate database.", width: 1000, height: 625 },
    ],
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "MCP"],
    githubLink: gh("AI-Agent"),
    demoLink: "https://personal-ai-agent-lyart.vercel.app/demo",
    demoNote: "First load can take up to a minute while the demo server wakes up.",
  },
  {
    title: "Shop Manager",
    slug: "shop-manager",
    origin: "personal",
    categories: ["Full-stack"],
    caseStudy: true,
    diagram: [
      "Telegram Mini App",
      "React + TypeScript",
      "PostgreSQL stock ledger",
    ],
    outcome:
      "Shop operations in English and Amharic, with staff access controls and business rules enforced in the database. SQL test suites and CI-gated deploys included.",
    year: "2026",
    tagline: "Run a whole shop from Telegram, in English and Amharic.",
    frame: "plain",
    highlights: [
      { value: "17", label: "database migrations" },
      { value: "5", label: "SQL test suites: security, stock, sales, reports, customers" },
      { value: "EN + አማ", label: "two languages, owner and staff roles" },
    ],
    summary:
      "Telegram Mini App that runs a local shop in English and Amharic: products, stock, sales, expenses and profit. A database-enforced stock ledger keeps cost data away from staff. The production app is private and opens only from the shop's Telegram bot, so the screenshots use its built-in sample-data mode.",
    decisions: [
      {
        title: "Business rules live in the database",
        body: "Tables are closed to the client. Every action goes through Postgres functions that re-check the caller's role, so a modified client cannot bypass the rules.",
      },
      {
        title: "Stock is a ledger, not a number",
        body: "Every change is a stock movement, and a test asserts that each product's cached stock equals the sum of its movements. Movements and sale lines cannot be updated or deleted.",
      },
      {
        title: "Cost and profit never reach staff",
        body: "Sale and product responses add cost and profit only when the caller is the owner. Staff also cannot sell below cost unless the owner allows it.",
      },
      {
        title: "Safe under retries and concurrency",
        body: "Each sale carries a client reference, so a retried request returns the original sale. Products are locked in id order, so two cashiers cannot sell the last unit twice and deadlocks are avoided. Prices always come from the product, never the client.",
      },
      {
        title: "Closing a permissions gap",
        body: "Platform default privileges exposed internal helper functions through the API. A migration now revokes execute on every function and re-applies the grants, and every later migration is written to follow that rule.",
      },
      {
        title: "Tested at every layer",
        body: "CI runs lint, type checks, unit tests, Edge Function checks, SQL suites for security, stock, sales and reports, and Playwright end-to-end tests. It also checks that no privileged secret reaches the browser bundle. Production deploys only after these pass.",
      },
    ],
    image: "/work/shop-manager/cover.webp",
    screenshots: [
      { src: "/work/shop-manager/dashboard.webp", alt: "Shop Manager owner dashboard with monthly sales, profit, stock worth and best sellers", caption: "Owner dashboard: money from sales, profit after expenses, stock worth and best sellers. Staff never see cost or profit.", width: 560, height: 1212 },
      { src: "/work/shop-manager/sell.webp", alt: "Shop Manager sell screen with two items in the cart", caption: "Selling screen: tap products to build a sale.", width: 560, height: 1212 },
      { src: "/work/shop-manager/sales.webp", alt: "Shop Manager sales history grouped by day with profit per sale", caption: "Sales history by day, with cashier, payment method and profit per sale.", width: 560, height: 1212 },
      { src: "/work/shop-manager/receipt.webp", alt: "Shop Manager receipt with items, total, profit, return and cancel actions", caption: "Receipt detail with share, return items and cancel sale. All screens use sample data.", width: 560, height: 1212 },
    ],
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL", "Edge Functions"],
    githubLink: gh("Buyer-App"),
  },
];

export const featuredProjects = projects;
export const companyProjects = projects.filter((p) => p.origin === "company");
export const personalProjects = projects.filter((p) => p.origin === "personal");
export const projectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);
