
import {
  Mail,
  MapPin,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import { profile } from "../data/profile";

export default function Contact() {
  return (
    <section id="contact" className="bg-[#0b1020] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Let's Work Together
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
            I'm open to discussing software engineering opportunities,
            full-stack development projects, and AI-powered solutions.
            Feel free to reach out.
          </p>
        </div>

        <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-[#101725] p-7 sm:p-10">
          <div className="mb-8 flex items-center gap-4">
            <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-cyan-400">
              <MessageCircle size={27} />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">
                Contact Information
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Connect with me through the following channels.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-400/40"
            >
              <Mail size={22} className="shrink-0 text-cyan-400" />

              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-500">Email</p>
                <p className="mt-1 break-all text-sm text-white">
                  {profile.email}
                </p>
              </div>

              <ArrowUpRight size={18} className="text-slate-400" />
            </a>

            <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <MapPin size={22} className="shrink-0 text-cyan-400" />
              <div>
                <p className="text-xs text-slate-500">Location</p>
                <p className="mt-1 text-sm text-white">
                  {profile.location}
                </p>
              </div>
            </div>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-400/40"
            >
              <div className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border border-cyan-400 text-xs font-bold text-cyan-400">
                G
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-500">GitHub</p>
                <p className="mt-1 text-sm text-white">
                  View my GitHub profile
                </p>
              </div>

              <ArrowUpRight size={18} className="text-slate-400" />
            </a>

            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-400/40"
              >
                <div className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded border border-cyan-400 text-xs font-bold text-cyan-400">
                  in
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500">LinkedIn</p>
                  <p className="mt-1 text-sm text-white">
                    Connect with me on LinkedIn
                  </p>
                </div>

                <ArrowUpRight size={18} className="text-slate-400" />
              </a>
            )}
          </div>

          <div className="mt-8 border-t border-white/10 pt-7 text-center">
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(
                "Professional Opportunity"
              )}`}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              <Mail size={18} />
              Send Me an Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
