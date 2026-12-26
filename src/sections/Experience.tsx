
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  CheckCircle2,
} from "lucide-react";

import { experiences } from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="bg-[#0b1020] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Career Journey
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Professional Experience
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            My professional journey in building enterprise applications,
            developing backend services, and delivering modern software
            solutions.
          </p>
        </div>

        <div className="relative">
          <div className="absolute bottom-0 left-3 top-0 w-px bg-gradient-to-b from-cyan-400 via-blue-500/40 to-transparent sm:left-5" />

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div
                key={`${experience.company}-${index}`}
                className="relative pl-10 sm:pl-16"
              >
                <div className="absolute left-0 top-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#0b1020] sm:left-2">
                  <BriefcaseBusiness
                    size={13}
                    className="text-cyan-400"
                  />
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#101725] p-6 transition hover:border-cyan-400/30 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div>
                      <h3 className="text-xl font-bold text-white sm:text-2xl">
                        {experience.designation}
                      </h3>

                      <p className="mt-2 text-lg font-semibold text-cyan-400">
                        {experience.company}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 text-sm text-slate-400">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={16} className="text-cyan-400" />
                        {experience.duration}
                      </span>

                      <span className="flex items-center gap-2">
                        <MapPin size={16} className="text-cyan-400" />
                        {experience.location}
                      </span>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-6">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
                      Project
                    </p>

                    <h4 className="text-lg font-semibold text-white">
                      {experience.project}
                    </h4>
                  </div>

                  <div className="mt-7">
                    <h4 className="mb-4 font-semibold text-white">
                      Key Responsibilities
                    </h4>

                    <ul className="space-y-3">
                      {experience.responsibilities.map(
                        (responsibility, responsibilityIndex) => (
                          <li
                            key={responsibilityIndex}
                            className="flex items-start gap-3 text-sm leading-7 text-slate-400"
                          >
                            <CheckCircle2
                              size={17}
                              className="mt-1 shrink-0 text-cyan-400"
                            />
                            <span>{responsibility}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <h4 className="mb-4 font-semibold text-white">
                      Technologies Used
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
