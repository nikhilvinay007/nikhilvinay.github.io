
import {
  Code2,
  Monitor,
  Database,
  Cloud,
  Layers3,
  BrainCircuit,
  Wrench,
} from "lucide-react";

import { skillCategories } from "../data/skills";

const categoryIcons = [
  Code2,
  Monitor,
  Database,
  Cloud,
  Layers3,
  BrainCircuit,
  Wrench,
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="px-6 py-28"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            My Expertise
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Technical <span className="text-blue-400">Skills</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-slate-400">
            Technologies and tools I work with across enterprise
            application development, cloud engineering and AI solutions.
          </p>

          <div className="mt-5 h-1 w-20 rounded-full bg-blue-500" />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[index];

            return (
              <div
                key={category.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-blue-500/[0.04]"
              >

                <div className="mb-5 flex items-center gap-4">

                  <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400 transition group-hover:bg-blue-500/20">
                    <Icon size={25} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">
                      {category.title}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      {category.skills.length} Technologies
                    </p>
                  </div>

                </div>

                <p className="mb-5 text-sm leading-6 text-slate-400">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-2">

                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-400/30 hover:text-blue-300"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
