
export interface Project {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  highlights: string[];
  featured: boolean;
  githubUrl: string;
  liveUrl: string;
  additionalGithubUrls?: {
    label: string;
    url: string;
  }[];
}

export const projects: Project[] = [
  {
    title: "IntelliDocsAI",
    category: "AI / Generative AI",
    description:
      "An AI-powered legal document assistant built using RAG architecture to query Indian legal documents through semantic search and LLM-powered responses.",
    technologies: [
      "React",
      ".NET 8",
      "FastAPI",
      "Python",
      "RAG",
      "FAISS",
      "Sentence Transformers",
      "Mistral LLM",
    ],
    highlights: [
      "Designed a full-stack architecture using React, .NET 8 API Gateway and FastAPI AI services.",
      "Implemented document ingestion and recursive character text splitting.",
      "Implemented semantic retrieval using FAISS and all-MiniLM-L6-v2 embeddings.",
      "Integrated cross-encoder reranking models to improve retrieval quality.",
      "Integrated Mistral 7B Instruct and Mistral 3B local LLMs.",
    ],
    featured: true,
    githubUrl: "https://github.com/nikhilvinay007/IntelliDocsAI",
    liveUrl: "",
  },

  {
    title: "AI Wealth Advisory Assistant",
    category: "AI / Generative AI",
    description:
      "An AI-powered wealth advisory solution providing contextual investment guidance and recommendation workflows.",
    technologies: [
      "Gemini API",
      "FastAPI",
      "FAISS",
      "Streamlit",
    ],
    highlights: [
      "Built an AI-powered wealth advisory solution.",
      "Used Gemini API for AI-powered capabilities.",
      "Integrated FastAPI, FAISS and Streamlit.",
      "Supported contextual investment guidance and recommendation workflows.",
    ],
    featured: true,
    githubUrl: "",
    liveUrl: "",
  },

  {
    title: "Employee Management System",
    category: "Full Stack Development",
    description:
      "An employee management application developed using Angular, ASP.NET Web API, Entity Framework Core and SQL Server.",
    technologies: [
      "Angular",
      "ASP.NET Web API",
      "Entity Framework Core",
      "SQL Server",
    ],
    highlights: [
      "Developed an employee management application.",
      "Built the frontend using Angular.",
      "Used ASP.NET Web API for backend development.",
      "Integrated Entity Framework Core and SQL Server.",
    ],
    featured: false,
    githubUrl: "https://github.com/nikhilvinay007/Angular.UI",
    additionalGithubUrls: [
      {
        label: "Backend Repository",
        url: "https://github.com/nikhilvinay007/WebApi",
      },
    ],
    liveUrl: "",
  },

  {
    title: "Easy Housing",
    category: "Web Application",
    description:
      "A housing management platform developed using ASP.NET MVC, Web API and SQL Server, with Azure deployment and role-based access control.",
    technologies: [
      "ASP.NET MVC",
      "Web API",
      "SQL Server",
      "Azure",
      "RBAC",
    ],
    highlights: [
      "Developed a housing management platform.",
      "Implemented ASP.NET MVC and Web API.",
      "Used SQL Server for data management.",
      "Worked with Azure deployment and role-based access control.",
    ],
    featured: false,
    githubUrl: "https://github.com/nikhilvinay007/EASY-housing",
    liveUrl: "",
  },

  {
    title: "Grocery Management",
    category: "Web Application",
    description:
      "An inventory and billing management application developed using ASP.NET, ADO.NET and SQL Server.",
    technologies: [
      "ASP.NET",
      "ADO.NET",
      "SQL Server",
    ],
    highlights: [
      "Developed an inventory management application.",
      "Implemented billing management functionality.",
      "Used ADO.NET for database connectivity.",
      "Used SQL Server for data management.",
    ],
    featured: false,
    githubUrl: "https://github.com/nikhilvinay007/Grocery",
    liveUrl: "",
  },
];
