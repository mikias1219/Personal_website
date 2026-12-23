// User-confirmed facts override the outdated downloadable PDF.
import { SITE_URL } from "@/lib/config";

export const site = {
  name: "Mikias Abate",
  role: "Product Engineer",
  url: SITE_URL,
  location: "Addis Ababa, Ethiopia",
  timeZone: "Africa/Addis_Ababa",
  utcOffset: "UTC+3",
  email: "mikiyasabate003@gmail.com",
  availability: "Open to full-time remote or hybrid roles worldwide",
  headline: "I lead enterprise products and build the AI inside them.",
  statement:
    "Product owner and technical lead of Selamnew Operations, a platform for projects, supply chain, inventory, assets and finance. I set the roadmap, lead the team and ship the releases.",
  linkedin: "https://www.linkedin.com/in/mikiasabate/",
  github: "https://github.com/mikias1219",
} as const;

export const socials = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Email", href: `mailto:${site.email}` },
];

export const about = [
  "I’m a product engineer in Addis Ababa with 3+ years of taking digital products from idea to launch. I combine product ownership, team leadership and hands-on engineering.",
  "At IE Network Solutions I own Selamnew Operations, the platform for projects, supply chain, inventory, assets and finance. Before that I worked on Selamnew Collaboration, the company’s web and mobile workspace, across its API, web app and mobile app.",
  "I studied Information Systems at Addis Ababa University and I’m Microsoft-certified in AI and data science. I’m open to full-time remote or hybrid roles worldwide.",
];

export const capabilities = [
  {
    title: "AI systems",
    number: "01",
    description:
      "Document retrieval, grounded chat, copilots and AI workflows.",
    projects: ["project-initiation-agent", "ai-job-matching", "checkpoint-ai-agent"],
  },
  {
    title: "Full-stack products",
    number: "02",
    description: "APIs, interfaces and data models that work together.",
    projects: ["selamnew-operations", "selamnew-collaboration", "workforce-intelligence", "shop-manager"],
  },
  {
    title: "Cloud & DevOps",
    number: "03",
    description:
      "Containers, infrastructure as code and automated deployments.",
    projects: ["workforce-intelligence", "checkpoint-ai-agent"],
  },
];

export const skills = [
  {
    title: "Product & Leadership",
    items: [
      "Product Ownership",
      "Roadmapping",
      "Requirements Gathering",
      "Business Process Design",
      "Stakeholder Management",
      "Team Leadership",
      "Agile / Scrum",
      "User Acceptance Testing",
      "Jira",
    ],
  },
  {
    title: "AI & Machine Learning",
    items: [
      "Azure AI Services",
      "Azure Machine Learning",
      "LLM Applications",
      "AI Agents",
      "AI Integration",
      "Python",
      "Power BI",
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      "NestJS",
      "Node.js",
      "FastAPI",
      "Django",
      "REST API Design",
      "PostgreSQL",
      "SQL",
      "MongoDB",
      "Redis",
    ],
  },
  {
    title: "Frontend & Mobile",
    items: [
      "Next.js",
      "React.js",
      "React Native",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Redux",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "Microsoft Azure",
      "Oracle Cloud (OCI)",
      "Docker",
      "CI/CD",
      "Jenkins",
      "GitHub Actions",
      "Git",
      "Linux",
      "Nginx",
    ],
  },
];
