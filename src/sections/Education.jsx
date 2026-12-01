import { GraduationCap } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { SectionHeading } from "../components/ui.jsx";
import { education } from "../data/profile.js";

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          number="05 — Education"
          title="Academic background."
          description="Formal computer science education complemented by an industry-ready full-stack certification."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {education.map((item, index) => (
            <Reveal
              key={item.institution}
              delay={index * 70}
              className="card flex gap-5 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-ink-900/5"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-indigo-600 text-white shadow-lg shadow-brand-600/20">
                <GraduationCap size={20} />
              </span>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-base font-bold tracking-tight text-ink-900 dark:text-white">
                    {item.institution}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-brand-600 dark:text-brand-400">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-ink-600 dark:text-mist-300">
                  {item.qualification}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-400 dark:text-mist-400">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
