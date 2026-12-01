import { Code2, Cloud, Database, Layers, Monitor, Server, Sparkles } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { SectionHeading } from "../components/ui.jsx";
import { skillGroups } from "../data/skills.js";

const ICONS = { code: Code2, monitor: Monitor, server: Server, database: Database, sparkles: Sparkles, cloud: Cloud, layers: Layers };

export default function Skills() {
  return (
    <section id="skills" className="relative bg-mist-100/60 py-20 sm:py-24 dark:bg-white/[0.02]">
      <div className="container-page">
        <SectionHeading
          number="02 — Technical Skills"
          title="A production-oriented technology stack."
          description="Organised by responsibility, so each technology is presented in the context of the systems where it is applied."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = ICONS[group.icon] || Layers;
            return (
              <Reveal
                key={group.key}
                delay={index * 60}
                className="card group h-full p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-400/60 hover:shadow-xl hover:shadow-ink-900/5"
              >
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-indigo-600 text-white shadow-lg shadow-brand-600/25 transition-transform duration-300 group-hover:scale-105">
                    <Icon size={19} />
                  </span>
                  <div>
                    <h3 className="text-base font-bold tracking-tight text-ink-900 dark:text-white">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-ink-400 dark:text-mist-400">
                      {group.blurb}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-mist-200 bg-white px-2.5 py-1.5 text-xs font-medium text-ink-700 transition-colors duration-200 hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:bg-white/5 dark:text-mist-200 dark:hover:text-brand-400"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}

          <Reveal delay={420} className="card flex flex-col justify-between bg-gradient-to-br from-ink-900 to-ink-800 p-6 text-white">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">
                Proficiency
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist-200">
                Every technology listed here has been applied in a delivered project. React, Python
                and Flask represent my deepest experience; the remaining tools were adopted where a
                project required them to perform in production.
              </p>
            </div>
            <p className="mt-6 font-mono text-[11px] text-mist-400">
              // every listed skill is backed by a delivered project
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
