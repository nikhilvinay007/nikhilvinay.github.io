
export interface Experience {
  company: string;
  designation: string;
  duration: string;
  location: string;
  project: string;
  projectDescription: string;
  responsibilities: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    company: "Virtusa",

    designation: "Full Stack Software Engineer",

    duration: "June 2022 – Present",

    location: "Chennai, India",

    project: "PW MRO Collab",

    projectDescription:
      "Enterprise platform supporting aircraft engine Maintenance, Repair and Overhaul (MRO) lifecycle management.",

    responsibilities: [
      "Contributed to application modernization by migrating .NET 6 to .NET 8 and Angular 8 to Angular 16.",

      "Developed and maintained microservices and REST API endpoints.",

      "Implemented Micro-Frontend architecture supporting aircraft engine MRO workflows.",

      "Implemented backend business logic and created database entities.",

      "Developed SQL queries and stored procedures using ADO.NET and SQL Server.",

      "Built Angular applications using Reactive Forms, RxJS, Route Guards, Lazy Loading and reusable components.",

      "Implemented role-based access functionality in Angular applications.",

      "Created and enhanced Azure DevOps build and release pipelines, including PowerShell scripting.",

      "Worked on deployment and environment-specific release activities.",

      "Integrated SonarQube into CI/CD pipelines to improve code quality and enforce coding standards.",

      "Supported production releases, hotfix deployments, issue resolution and enterprise application maintenance.",
    ],

    technologies: [
      ".NET 8",
      "C#",
      "ASP.NET Core",
      "Angular 16",
      "TypeScript",
      "SQL Server",
      "ADO.NET",
      "Microservices",
      "Micro-Frontend",
      "Azure DevOps",
      "PowerShell",
      "SonarQube",
      "CI/CD",
    ],
  },
];

