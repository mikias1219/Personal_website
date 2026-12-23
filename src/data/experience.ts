// Source of truth: facts confirmed by Mikias. Downloadable PDF: public/Mikias_Abate_CV.pdf.
export interface Role {
  period: string;
  title: string;
  org: string;
  location?: string;
  type?: string;
  points: string[];
  current?: boolean;
  confirmation?: string;
}
export const experience: Role[] = [
  {
    period: "Nov 2026 – present",
    title: "Product Engineer",
    org: "IE Network Solutions",
    location: "Addis Ababa",
    current: true,
    points: [
      "Product owner and technical lead of Selamnew Operations: own the vision, roadmap and priorities, and turn business needs into requirements, approval workflows and reports.",
      "Led the full move from the legacy supply chain system: 200+ projects, 260+ suppliers and 2,300+ manufacturers, with user acceptance testing by the business teams.",
      "Lead development of an AI assistant that speeds up contract review from award to project kickoff, and connected the platform to the company CRM.",
      "Lead the team through Agile sprints, manage every production release, and run DevOps: containers, CI/CD, Oracle Cloud servers and monitoring.",
    ],
  },
  {
    period: "Apr 2026 – Nov 2026",
    title: "Software Engineer",
    org: "IE Network Solutions",
    location: "Addis Ababa",
    points: [
      "Worked on all three parts of Selamnew Collaboration, the company workspace: the NestJS API, the Next.js web app and the React Native mobile app. Built calls and meetings, the document library and co-editing, notifications and calendar.",
      "Handled DevOps end to end: Docker containers, Jenkins CI/CD pipelines, Linux servers and production monitoring.",
    ],
  },
  {
    period: "Jun 2025 – Apr 2026",
    title: "Junior AI Engineer",
    org: "IE Network Solutions",
    location: "Addis Ababa",
    points: [
      "Delivered an Azure AI solution that reads, scores and matches business documents for decision-makers, including CV extraction and job matching for hiring.",
      "Built AI features for real business workflows with Azure OpenAI, Document Intelligence and Azure AI Search.",
    ],
  },
  {
    period: "Mar 2025 – Jul 2025",
    title: "AI & Data Science Graduate Trainee",
    org: "IE Network Solutions",
    location: "Hybrid",
    points: [
      "Graduate trainee program in AI and data science; promoted to Junior AI Engineer.",
    ],
  },
  {
    period: "Feb 2025 – Jul 2025",
    title: "Full-Stack Engineer",
    org: "ATLAS",
    points: [
      "Built and launched web applications for clients with Next.js, NestJS and PostgreSQL, from requirements gathering to deployment.",
    ],
  },
  {
    period: "2023 – Mar 2025",
    title: "Freelance Software Developer",
    org: "Self-employed",
    location: "Addis Ababa",
    points: [
      "Built an inventory and sales system for a private company, with a desktop companion app for stock, customer records and receipt printing.",
      "Built web applications for clients, from requirements to launch.",
    ],
  },
  {
    period: "Mar 2024 – May 2024",
    title: "Web Development Intern",
    org: "Prodigy InfoTech",
    location: "Remote",
    points: [
      "Built web applications using Python and web infrastructure tooling.",
    ],
  },
  {
    period: "Feb 2024 – Mar 2024",
    title: "Full-Stack Developer Intern",
    org: "Addis Ababa University",
    points: ["Developed SQL-backed full-stack web features."],
  },
];
export interface Credential {
  id: string;
  name: string;
  issuer: "Microsoft" | "DataCamp";
  code?: string;
  issued?: string;
  validTo?: string;
  credentialId?: string;
  certificationNumber?: string;
  level: "Associate" | "Career certification";
  category: "AI engineering" | "Machine learning" | "Data engineering";
  summary: string;
  skills: string[];
  status: "Active" | "Expired" | "Pending";
  verifyUrl: string;
  recordUrl?: string;
  pdfUrl?: string;
  previewUrl?: string;
  pdfKind?: "issuer-record-print" | "issuer-original";
  detailsSource: string;
  confirmation?: string;
}
// Microsoft records checked 29 Oct 2026. DataCamp issue dates and IDs checked
// against supplied original PDFs; expiry months match the public LinkedIn record.
export const certifications: Credential[] = [
  {
    id: "ai-102",
    name: "Microsoft Certified: Azure AI Engineer Associate",
    issuer: "Microsoft",
    code: "AI-102",
    issued: "Apr 8, 2026",
    validTo: "Apr 9, 2027",
    credentialId: "9CBA5A4FC0E8DBE8",
    certificationNumber: "04AAEK-B04657",
    level: "Associate",
    category: "AI engineering",
    status: "Active",
    summary:
      "Azure AI solutions across generative AI, agents, computer vision, natural language processing and knowledge mining.",
    skills: [
      "Plan and manage Azure AI solutions",
      "Generative AI",
      "Agentic solutions",
      "Computer vision",
      "Natural language processing",
      "Knowledge mining and information extraction",
    ],
    verifyUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/mikiasabate-1946/9CBA5A4FC0E8DBE8?sharingId=ED5C9A47B84A3590",
    recordUrl:
      "https://learn.microsoft.com/en-us/users/mikiasabate-1946/credentials/9CBA5A4FC0E8DBE8",
    pdfUrl: "/certificates/microsoft-azure-ai-engineer-associate.pdf",
    previewUrl: "/certificates/microsoft-azure-ai-engineer-associate.webp",
    pdfKind: "issuer-record-print",
    detailsSource: "Microsoft Learn public credential record",
  },
  {
    id: "dp-100",
    name: "Microsoft Certified: Azure Data Scientist Associate",
    issuer: "Microsoft",
    code: "DP-100",
    issued: "Jun 2, 2025",
    validTo: "Jun 3, 2027",
    credentialId: "E13F0127DECF94B4",
    certificationNumber: "AE5516-EBF6EL",
    level: "Associate",
    category: "Machine learning",
    status: "Active",
    summary:
      "Designing machine-learning solutions, running experiments, training and deploying models, and optimizing language models on Azure.",
    skills: [
      "Design and prepare machine-learning solutions",
      "Data exploration and experiments",
      "Model training and deployment",
      "Language-model optimization",
    ],
    verifyUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/mikiasabate-1946/E13F0127DECF94B4?sharingId=ED5C9A47B84A3590",
    recordUrl:
      "https://learn.microsoft.com/en-us/users/mikiasabate-1946/credentials/E13F0127DECF94B4",
    pdfUrl: "/certificates/microsoft-azure-data-scientist-associate.pdf",
    previewUrl: "/certificates/microsoft-azure-data-scientist-associate.webp",
    pdfKind: "issuer-record-print",
    detailsSource: "Microsoft Learn public credential record",
  },
  {
    id: "datacamp-data-engineer",
    name: "Data Engineer",
    issuer: "DataCamp",
    credentialId: "DE0012274611368",
    issued: "Sep 9, 2025",
    validTo: "Sep 2027",
    level: "Career certification",
    category: "Data engineering",
    status: "Active",
    summary:
      "Making data usable through data management, analysis and programming for engineering.",
    skills: [
      "Data management",
      "Exploratory analysis",
      "Programming for engineering",
    ],
    verifyUrl: "https://www.datacamp.com/certificate/DE0012274611368",
    pdfUrl: "/certificates/datacamp-data-engineer.pdf",
    previewUrl: "/certificates/datacamp-data-engineer.webp",
    pdfKind: "issuer-original",
    detailsSource:
      "User-supplied original DataCamp certificate PDF; expiry month from public LinkedIn record",
  },
  {
    id: "datacamp-data-engineer-associate",
    name: "Data Engineer Associate",
    issuer: "DataCamp",
    credentialId: "DEA0012533890898",
    issued: "Aug 14, 2025",
    validTo: "Aug 2027",
    level: "Associate",
    category: "Data engineering",
    status: "Active",
    summary:
      "Associate-level data-engineering certification focused on data management and engineering foundations.",
    skills: ["Data management", "Data-engineering foundations"],
    verifyUrl: "https://www.datacamp.com/certificate/DEA0012533890898",
    pdfUrl: "/certificates/datacamp-data-engineer-associate.pdf",
    previewUrl: "/certificates/datacamp-data-engineer-associate.webp",
    pdfKind: "issuer-original",
    detailsSource:
      "User-supplied original DataCamp certificate PDF; expiry month from public LinkedIn record",
  },
  {
    id: "datacamp-developers",
    name: "AI Engineer for Developers Associate",
    issuer: "DataCamp",
    credentialId: "AIEDA0015379738598",
    issued: "Aug 19, 2025",
    validTo: "Aug 2027",
    level: "Associate",
    category: "AI engineering",
    status: "Active",
    summary:
      "Building AI-powered applications with programming, model development and responsible AI practices.",
    skills: [
      "Programming for AI",
      "Model development",
      "Data governance for AI",
    ],
    verifyUrl: "https://www.datacamp.com/certificate/AIEDA0015379738598",
    pdfUrl: "/certificates/datacamp-ai-engineer-developers-associate.pdf",
    previewUrl: "/certificates/datacamp-ai-engineer-developers-associate.webp",
    pdfKind: "issuer-original",
    detailsSource:
      "User-supplied original DataCamp certificate PDF; expiry month from public LinkedIn record",
  },
  {
    id: "datacamp-data-scientists",
    name: "AI Engineer for Data Scientists Associate",
    issuer: "DataCamp",
    credentialId: "AEDS0019404147147",
    issued: "Aug 21, 2025",
    validTo: "Aug 2027",
    level: "Associate",
    category: "AI engineering",
    status: "Active",
    summary:
      "AI data-science foundations across data management, exploratory analysis, model development and governance.",
    skills: [
      "Data management",
      "Exploratory analysis",
      "Model development for AI",
      "Data governance for AI",
    ],
    verifyUrl: "https://www.datacamp.com/certificate/AEDS0019404147147",
    pdfUrl: "/certificates/datacamp-ai-engineer-data-scientists-associate.pdf",
    previewUrl:
      "/certificates/datacamp-ai-engineer-data-scientists-associate.webp",
    pdfKind: "issuer-original",
    detailsSource:
      "User-supplied original DataCamp certificate PDF; expiry month from public LinkedIn record",
  },
];
export const education = {
  degree: "B.Sc. Information Systems",
  school: "Addis Ababa University",
  period: "Jun 2020 – Jul 2024",
};
// User-selected CV: Mikias_Abate_CV.pdf (22 Dec 2026).
// Keep website facts sourced from typed records rather than parsing this PDF.
// Never surface phone numbers from the PDF on the site or in the assistant.
export const cv = {
  url: "/Mikias_Abate_CV.pdf",
  filename: "Mikias_Abate_CV.pdf",
  outdated: false,
};
