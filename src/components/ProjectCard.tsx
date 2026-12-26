
import { ExternalLink } from "lucide-react";
import type { Project } from "../data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const hasGithubLinks =
    project.githubUrl || (project.additionalGithubUrls?.length ?? 0) > 0;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#101725] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 sm:p-7">
      <div className="mb-5 flex items-center justify-between">
        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
          {project.category}
        </span>

        {project.featured && (
          <span className="text-xs font-medium text-amber-300">
            Featured Project
          </span>
        )}
      </div>

      <h3 className="text-xl font-bold text-white transition group-hover:text-cyan-300">
        {project.title}
      </h3>

      <p className="mt-4 text-sm leading-7 text-slate-400">
        {project.description}
      </p>

      <div className="mt-6">
        <h4 className="mb-3 text-sm font-semibold text-slate-200">
          Key Highlights
        </h4>

        <ul className="space-y-2">
          {project.highlights.map((highlight, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-sm leading-6 text-slate-400"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-md bg-white/5 px-2.5 py-1.5 text-xs text-slate-300"
          >
            {technology}
          </span>
        ))}
      </div>

      {(hasGithubLinks || project.liveUrl) && (
        <div className="mt-auto mt-7 flex flex-wrap gap-4 border-t border-white/10 pt-5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-300 transition hover:text-cyan-400"
            >
              {project.title === "Employee Management System"
                ? "Frontend Repository"
                : "GitHub"}
            </a>
          )}

          {project.additionalGithubUrls?.map((repository) => (
            <a
              key={repository.url}
              href={repository.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-300 transition hover:text-cyan-400"
            >
              {repository.label}
            </a>
          ))}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-cyan-400"
            >
              <ExternalLink size={17} />
              Live Demo
            </a>
          )}
        </div>
      )}
    </article>
  );
}
