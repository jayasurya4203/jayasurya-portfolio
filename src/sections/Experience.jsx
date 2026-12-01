import { Briefcase } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { SectionHeading } from "../components/ui.jsx";
import { experience } from "../data/profile.js";

export default function Experience() {
  return (
    <section id="experience" className="relative bg-mist-100/60 py-20 sm:py-24 dark:bg-white/[0.02]">
      <div className="container-page">
        <SectionHeading
          number="04 — Experience"
          title="Professional and institutional experience."
          description="Employment and internship experience, complemented by independent project delivery."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="relative pl-8">
            <span className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-brand-500/50 via-mist-300 to-transparent dark:via-white/10" />
            {experience.map((job, index) => (
              <Reveal key={job.company} delay={index * 80} className="relative pb-10 last:pb-0">
                <span className="absolute -left-8 top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 border-brand-500 bg-white dark:bg-ink-950">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                </span>
                <div className="card p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                        <Briefcase size={18} />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold tracking-tight text-ink-900 dark:text-white">
                          {job.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-brand-600 dark:text-brand-400">
                          {job.company}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-xs font-semibold text-ink-500 dark:text-mist-300">
                        {job.period}
                      </p>
                      <p className="mt-1 text-xs text-ink-400 dark:text-mist-400">{job.location}</p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed wrap-anywhere text-ink-500 dark:text-mist-400">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className="card bg-gradient-to-br from-ink-900 to-ink-800 p-7 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">
              Independent project delivery
            </p>
            <p className="mt-4 text-sm leading-relaxed text-mist-200">
              In parallel with formal employment, I design, build, deploy and maintain full
              applications independently — the majority of the projects presented on this site were
              delivered end to end.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-mist-200">
              {[
                "Deployed eight applications on Render and Vercel",
                "Owned backend APIs, databases and deployment pipelines end to end",
                "Implemented automated test suites where correctness was critical (hwassist: 71 tests)",
                "Maintained complete documentation across all public repositories",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-400" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
