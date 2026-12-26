
import { Mail, ArrowUp } from "lucide-react";
import { profile } from "../data/profile";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#080b14] px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <a href="#home" className="text-xl font-bold text-white">
            N<span className="text-cyan-400">.</span>
          </a>

          <p className="mt-2 text-sm text-slate-500">
            © {currentYear} {profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="font-medium text-slate-400 transition hover:text-cyan-400"
          >
            GitHub
          </a>

          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="font-medium text-slate-400 transition hover:text-cyan-400"
            >
              LinkedIn
            </a>
          )}

          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-slate-400 transition hover:text-cyan-400"
          >
            <Mail size={20} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="ml-3 rounded-lg border border-white/10 p-2 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-400"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
