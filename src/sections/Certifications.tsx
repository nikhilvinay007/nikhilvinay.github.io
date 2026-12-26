
import {
  Award,
  Trophy,
  ShieldCheck,
  Cloud,
  BrainCircuit,
  Code2,
} from "lucide-react";

import {
  certifications,
  achievements,
} from "../data/certifications";

const certificationIcons = [
  BrainCircuit,
  Cloud,
  Cloud,
  ShieldCheck,
  Code2,
  BrainCircuit,
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-[#0b1020] px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Professional Development
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Certifications & Achievements
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Professional certifications and technical achievements
            demonstrating my commitment to continuous learning and
            engineering excellence.
          </p>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-cyan-400">
              <Award size={22} />
            </div>

            <h3 className="text-xl font-bold text-white">
              Professional Certifications
            </h3>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((certification, index) => {
              const Icon =
                certificationIcons[index % certificationIcons.length];

              return (
                <article
                  key={certification.name}
                  className="rounded-2xl border border-white/10 bg-[#101725] p-6 transition hover:-translate-y-1 hover:border-cyan-400/30"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-cyan-400">
                      <Icon size={23} />
                    </div>

                    <span className="text-xs text-slate-500">
                      {certification.category}
                    </span>
                  </div>

                  <h4 className="text-lg font-semibold text-white">
                    {certification.name}
                  </h4>

                  <p className="mt-3 text-sm text-slate-400">
                    {certification.issuer}
                  </p>

                  {certification.code && (
                    <p className="mt-4 inline-block rounded-md bg-white/5 px-3 py-1.5 text-xs text-cyan-300">
                      {certification.code}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-xl border border-amber-400/20 bg-amber-400/10 p-3 text-amber-300">
              <Trophy size={22} />
            </div>

            <h3 className="text-xl font-bold text-white">
              Hackathons & Achievements
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {achievements.map((achievement) => (
              <article
                key={achievement.title}
                className="rounded-2xl border border-white/10 bg-[#101725] p-6 transition hover:border-amber-400/30"
              >
                <div className="mb-4 flex items-center gap-3">
                  <Trophy
                    size={21}
                    className="text-amber-300"
                  />

                  <h4 className="text-lg font-semibold text-white">
                    {achievement.title}
                  </h4>
                </div>

                <p className="text-sm leading-7 text-slate-400">
                  {achievement.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
