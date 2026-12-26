
import { FolderGit2 } from "lucide-react";

import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#080b14] px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            My Work
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Projects & Applications
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            A selection of projects demonstrating my experience in
            full-stack development, enterprise applications, and
            AI-powered solutions.
          </p>
        </div>

        <div className="mb-10 flex items-center gap-3">
          <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-cyan-400">
            <FolderGit2 size={22} />
          </div>

          <div>
            <p className="font-semibold text-white">
              Featured and Personal Projects
            </p>
            <p className="text-sm text-slate-400">
              {projects.length} projects
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
