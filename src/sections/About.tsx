
import {
  Code2,
  Layers3,
  Cloud,
  BrainCircuit,
  BriefcaseBusiness,
} from "lucide-react";

import { profile } from "../data/profile";

const strengths = [
  {
    icon: Code2,
    title: "Backend Engineering",
    description:
      "Building enterprise applications, REST APIs and scalable backend services using C#, .NET 8 and SQL Server.",
  },
  {
    icon: Layers3,
    title: "Frontend Development",
    description:
      "Developing modern Angular applications with reusable components, RxJS, Reactive Forms and Micro-Frontend architecture.",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "Working with Azure DevOps, CI/CD pipelines, PowerShell scripting and production deployment activities.",
  },
  {
    icon: BrainCircuit,
    title: "AI Solutions",
    description:
      "Building AI-powered applications using RAG, FAISS, FastAPI, semantic search and LLM integrations.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            About <span className="text-blue-400">Me</span>
          </h2>

          <div className="mt-5 h-1 w-20 rounded-full bg-blue-500" />
        </div>

        <div className="grid gap-14 lg:grid-cols-2">

          {/* Introduction */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl border border-blue-400/20 bg-blue-500/10 p-3 text-blue-400">
                <BriefcaseBusiness size={24} />
              </div>

              <h3 className="text-xl font-semibold text-white">
                Software Engineer & Problem Solver
              </h3>
            </div>

            <p className="text-base leading-8 text-slate-400">
              {profile.summary}
            </p>

            <p className="mt-6 text-base leading-8 text-slate-400">
              My professional experience includes enterprise application
              modernization, microservices development, Angular application
              development, SQL Server database operations and production
              support.
            </p>

            <p className="mt-6 text-base leading-8 text-slate-400">
              Alongside enterprise software engineering, I have worked on
              AI-powered applications involving Retrieval-Augmented
              Generation, semantic search, vector databases and
              Large Language Model integrations.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-4">

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-3xl font-bold text-blue-400">
                  4 Years
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  Professional Experience
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-3xl font-bold text-blue-400">
                  Full Stack
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  Software Engineering
                </p>
              </div>

            </div>
          </div>

          {/* Professional strengths */}
          <div className="grid gap-5 sm:grid-cols-2">

            {strengths.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-blue-500/[0.04]"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-blue-500/10 p-3 text-blue-400 transition group-hover:bg-blue-500/20">
                    <Icon size={25} />
                  </div>

                  <h3 className="mb-3 text-lg font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}
