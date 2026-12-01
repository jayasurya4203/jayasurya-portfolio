import { Download, FileText, Github } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { profile } from "../data/profile.js";

export default function ResumeCta() {
  return (
    <section id="resume" className="relative py-16 sm:py-20">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink-950 via-ink-900 to-ink-800 px-7 py-12 text-center sm:px-14">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="glow pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-mist-200">
              <FileText size={14} /> Resume
            </span>
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Resume and source repositories.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-mist-300">
              Download the current resume as a PDF, or review the source repositories directly —
              every project listed is documented, versioned and independently delivered.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-ink-950 transition-transform hover:-translate-y-0.5"
              >
                <Download size={16} /> Download Resume (PDF)
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                <Github size={16} /> View GitHub
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-brand-300 transition-colors hover:text-white"
              >
                {profile.email}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
