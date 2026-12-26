
export interface Certification {
  name: string;
  issuer: string;
  category: string;
  code?: string;
}

export interface Achievement {
  title: string;
  description: string;
  category: string;
}

export const certifications: Certification[] = [
  {
    name: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    category: "Cloud & AI",
    code: "AIF-C01",
  },
  {
    name: "Azure AI Fundamentals",
    issuer: "Microsoft",
    category: "Cloud & AI",
    code: "AI-900",
  },
  {
    name: "Azure Fundamentals",
    issuer: "Microsoft",
    category: "Cloud",
    code: "AZ-900",
  },
  {
    name: "Virtusa Certified Agile Developer",
    issuer: "Virtusa",
    category: "Professional",
  },
  {
    name: "GenAI Assisted Engineer",
    issuer: "Virtusa",
    category: "AI & Engineering",
  },
  {
    name: "Agentic AI Engineer",
    issuer: "Virtusa",
    category: "AI & Engineering",
  },
];

export const achievements: Achievement[] = [
  {
    title: "GEN AI Hackathon",
    description:
      "Developed an AI Wealth Advisor using Gemini API.",
    category: "Hackathon",
  },
  {
    title: "Digital Engineering Hackathon",
    description:
      "Participated with a .NET-based solution.",
    category: "Hackathon",
  },
];
