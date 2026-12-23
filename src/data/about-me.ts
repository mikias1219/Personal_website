/**
 * Extra Q&A pairs for the chat assistant. Only restates facts already present
 * in profile, experience, projects or certifications — never new claims.
 */
export interface PersonalFact {
  question: string;
  answer: string;
}

export const personalFacts: PersonalFact[] = [
  {
    question: "Who is Mikias?",
    answer:
      "Mikias Abate is a Product Engineer based in Addis Ababa, Ethiopia. He currently works at IE Network Solutions.",
  },
  {
    question: "What is Mikias’s current role?",
    answer:
      "Product Engineer at IE Network Solutions in Addis Ababa, from November 2026 to present. He is product owner and technical lead of Selamnew Operations.",
  },
  {
    question: "Where is Mikias based?",
    answer: "Addis Ababa, Ethiopia (Africa/Addis_Ababa, UTC+3).",
  },
  {
    question: "Is Mikias available for work?",
    answer:
      "He is open to full-time remote or hybrid roles worldwide. Use the contact form or email mikiyasabate003@gmail.com.",
  },
  {
    question: "Where did Mikias study?",
    answer:
      "B.Sc. Information Systems at Addis Ababa University, June 2020 to July 2024.",
  },
  {
    question: "How do I download Mikias’s CV?",
    answer:
      "Download the current CV from /Mikias_Abate_CV.pdf on this site, or use the Download CV buttons in the header and contact section.",
  },
  {
    question: "Which Microsoft certifications does Mikias hold?",
    answer:
      "Azure AI Engineer Associate (AI-102) and Azure Data Scientist Associate (DP-100). Both have public Microsoft Learn verification links on the certifications page.",
  },
  {
    question: "What AI projects has Mikias built?",
    answer:
      "His main AI project is Compass (earlier name: Checkpoint), a personal AI chief of staff where risky actions wait for human approval, with a public demo, offline evals and CI. At IE Network Solutions he also delivered hiring AI on Azure (CV extraction, candidate scoring and job matching), and he now leads development of the Project Initiation Agent, which reviews contracts and prepares project start-up documents.",
  },
  {
    question: "Is the migration finished?",
    answer:
      "Yes. Mikias led the move from the legacy supply chain system to Selamnew Operations: 200+ projects, 260+ suppliers and 2,300+ manufacturers, tested with the business teams module by module.",
  },
];
