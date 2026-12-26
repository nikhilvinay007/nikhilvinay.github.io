
import {
  GraduationCap,
  CalendarDays,
  MapPin,
  BookOpen,
} from "lucide-react";

import { education } from "../data/education";

export default function Education() {
  return (
    <section
      id="education"
      className="bg-[#080b14] px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Academic Background
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Education
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            My academic foundation in computer applications and
            software development.
          </p>
        </div>

        <div className="max-w-3xl">
          {education.map((item, index) => (
            <article
              key={`${item.degree}-${index}`}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101725] p-7 transition hover:border-cyan-400/30 sm:p-9"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan-400/5 blur-3xl" />

              <div className="relative">
                <div className="mb-7 flex items-center justify-between">
                  <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-cyan-400">
                    <GraduationCap size={28} />
                  </div>

                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300">
                    {item.duration}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {item.degree}
                </h3>

                <div className="mt-5 space-y-3">
                  <p className="flex items-center gap-3 text-slate-300">
                    <BookOpen size={18} className="text-cyan-400" />
                    {item.institution}
                  </p>

                  <p className="flex items-center gap-3 text-sm text-slate-400">
                    <MapPin size={17} className="text-cyan-400" />
                    {item.location}
                  </p>

                  <p className="flex items-center gap-3 text-sm text-slate-400">
                    <CalendarDays size={17} className="text-cyan-400" />
                    {item.duration}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
