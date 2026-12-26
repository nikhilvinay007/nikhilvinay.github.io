
export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Backend Development",
    description: "Enterprise backend and API development",
    skills: [
      "C#",
      ".NET Core",
      ".NET 8",
      "ASP.NET Core",
      "ASP.NET Web API",
      "REST APIs",
      "ADO.NET",
      "Entity Framework Core",
    ],
  },
  {
    title: "Frontend Development",
    description: "Modern frontend application development",
    skills: [
      "Angular 16+",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Reactive Forms",
      "RxJS",
      "Route Guards",
      "Lazy Loading",
    ],
  },
  {
    title: "Database",
    description: "Relational database development",
    skills: [
      "SQL Server",
      "Stored Procedures",
      "Query Optimization",
    ],
  },
  {
    title: "Cloud & DevOps",
    description: "Build, release and deployment workflows",
    skills: [
      "Azure DevOps",
      "Azure App Services",
      "CI/CD Pipelines",
      "Jenkins",
      "SonarQube",
      "PowerShell",
      "Git",
    ],
  },
  {
    title: "Architecture",
    description: "Enterprise application architecture",
    skills: [
      "Microservices",
      "Micro-Frontend Architecture",
    ],
  },
  {
    title: "AI & Generative AI",
    description: "AI-powered applications and retrieval systems",
    skills: [
      "RAG",
      "FAISS",
      "Vector Databases",
      "Semantic Search",
      "Sentence Transformers",
      "LLM Integration",
      "Python",
      "FastAPI",
    ],
  },
  {
    title: "Developer Tools",
    description: "Development and engineering productivity",
    skills: [
      "Visual Studio",
      "VS Code",
      "Postman",
      "SSMS",
      "GitHub Copilot",
    ],
  },
];
