import { Award, Trophy } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { SectionHeading } from "../components/ui.jsx";
import { achievements, certifications } from "../data/profile.js";

export default function Credentials() {
  return (
    <section id="credentials" className="relative bg-mist-100/60 py-20 sm:py-24 dark:bg-white/[0.02]">
      <div className="container-page">
        <SectionHeading
          number="06 — Certifications & Achievements"
          title="Certifications and achievements."
          description="Industry certifications and recognised project outcomes."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400">
                <Award size={17} />
              </span>
              <h3 className="text-lg font-bold tracking-tight text-ink-900 dark:text-white">
                Certifications
              </h3>
            </div>

            <div className="mt-5 grid gap-3">
              {certifications.map((item, index) => (
                <Reveal
                  key={item.name}
                  delay={index * 60}
                  className="card flex items-start justify-between gap-4 p-5 transition-colors hover:border-brand-400/60"
                >
                  <div>
                    <p className="text-sm font-bold text-ink-900 dark:text-white">{item.name}</p>
                    <p className="mt-1 text-xs text-ink-400 dark:text-mist-400">{item.note}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-mist-100 px-2.5 py-1 text-[11px] font-semibold text-ink-600 dark:bg-white/5 dark:text-mist-300">
                    {item.issuer}
                  </span>
                </Reveal>
              ))}
              <Reveal
                delay={240}
                className="rounded-2xl border border-dashed border-mist-300 p-5 text-xs leading-relaxed text-ink-400 dark:border-white/10 dark:text-mist-400"
              >
                Certificate scans can be added on request — they are kept out of the public build to
                avoid publishing personal documents.
              </Reveal>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-amber-500/12 text-amber-600 dark:text-amber-400">
                <Trophy size={17} />
              </span>
              <h3 className="text-lg font-bold tracking-tight text-ink-900 dark:text-white">
                Achievements
              </h3>
            </div>

            <div className="mt-5 grid gap-3">
              {achievements.map((item, index) => (
                <Reveal
                  key={item.title}
                  delay={index * 70}
                  className="card relative overflow-hidden p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink-900/5"
                >
                  <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-brand-500 to-indigo-500" />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pl-3">
                    <p className="text-sm font-bold text-ink-900 dark:text-white">{item.title}</p>
                    <span className="font-mono text-[11px] text-ink-400 dark:text-mist-400">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-2 pl-3 text-sm leading-relaxed text-ink-500 dark:text-mist-400">
                    {item.detail}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
