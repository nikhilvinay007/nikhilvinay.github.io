
export interface Profile {
  name: string;
  initials: string;
  role: string;
  specialization: string[];
  experience: string;
  location: string;
  availability: string;
  email: string;
  github: string;
  linkedin: string;
  summary: string;
}

export const profile: Profile = {
  name: "Nikhilvinay Chinthapuri",

  initials: "NC",

  role: "Full Stack Software Engineer",

  specialization: [
    ".NET 8",
    "Angular",
    "Microservices",
    "AI Solutions",
  ],

  experience: "4 Years",

  location: "Hyderabad, India",

  availability: "Open to Work",

  email: "nikhilvinay007nv@gmail.com",

  github: "https://github.com/nikhilvinay007",

  linkedin: "https://www.linkedin.com/in/nikhilvinay8055",

  summary:
    "Full Stack Software Engineer with 4 years of experience building enterprise applications using .NET 8, Angular, SQL Server, Microservices, REST APIs, and CI/CD pipelines. Experienced in production support and AI-powered solutions using RAG, FAISS, FastAPI, semantic search, and LLM integrations.",
};
