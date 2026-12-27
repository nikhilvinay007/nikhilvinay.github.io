
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Database,
  Cloud,
  BrainCircuit,
  Terminal,
} from "lucide-react";

import { profile } from "../data/profile";

const technologies = [
  {
    name: ".NET 8",
    description: "Backend Development",
    icon: Code2,
  },
  {
    name: "Angular",
    description: "Frontend Development",
    icon: Terminal,
  },
  {
    name: "SQL Server",
    description: "Database Engineering",
    icon: Database,
  },
  {
    name: "Azure DevOps",
    description: "Cloud & CI/CD",
    icon: Cloud,
  },
  {
    name: "GenAI / RAG",
    description: "AI Solutions",
    icon: BrainCircuit,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#080b14] px-6 pb-24 pt-32 lg:pb-32 lg:pt-40"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-sm text-emerald-300">
              {profile.availability}
            </span>
          </div>

          <p className="mb-3 text-lg font-medium text-cyan-400">
            Hello, I'm
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl xl:text-6xl">
            {profile.name}
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-slate-300 sm:text-3xl">
            {profile.role}
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {profile.specialization.map((item) => (
              <span
                key={item}
                className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Explore My Work
              <ArrowRight size={18} />
            </a>

            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              Download Resume
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-slate-400">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-cyan-400"
            >
              GitHub
            </a>

            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-cyan-400"
              >
                LinkedIn
              </a>
            )}

            <span>{profile.location}</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-cyan-400/30 via-blue-500/10 to-purple-500/20 blur-xl" />

          <div className="relative rounded-3xl border border-white/10 bg-[#101725]/90 p-7 shadow-2xl backdrop-blur-xl sm:p-9">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-sm text-slate-400">Technical Expertise</p>
                <h3 className="mt-1 text-xl font-semibold text-white">
                  Engineering Stack
                </h3>
              </div>

              <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
                <Code2 size={25} />
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {technologies.map((technology) => {
                const Icon = technology.icon;

                return (
                  <div
                    key={technology.name}
                    className="flex items-center gap-4"
                  >
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-cyan-400">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h4 className="font-medium text-white">
                        {technology.name}
                      </h4>
                      <p className="mt-1 text-sm text-slate-400">
                        {technology.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-7">
              <div>
                <p className="text-3xl font-bold text-cyan-400">4+</p>
                <p className="mt-1 text-sm text-slate-400">
                  Years Experience
                </p>
              </div>

              <div>
                <p className="text-3xl font-bold text-cyan-400">5</p>
                <p className="mt-1 text-sm text-slate-400">
                  Projects
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-slate-500 transition hover:text-cyan-400"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
