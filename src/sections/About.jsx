import { GraduationCap, MapPin, Target, Briefcase } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { SectionHeading } from "../components/ui.jsx";
import { profile, experience, education } from "../data/profile.js";

const FACTS = [
  { icon: MapPin, label: "Location", value: profile.location },
  { icon: GraduationCap, label: "Currently studying", value: `${education[0].qualification} at ${education[0].institution}` },
  { icon: Briefcase, label: "Worked with", value: experience[0].company },
  { icon: Target, label: "Focus", value: profile.subtitle },
];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          number="01 — About Me"
          title="A professional profile built on delivered systems."
          description="Engineering education, institutional experience and a portfolio of deployed applications."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <Reveal className="card p-7 sm:p-9">
            <p className="text-lg font-semibold leading-relaxed text-ink-800 dark:text-mist-100">
              {profile.intro}
            </p>
            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-ink-500 dark:text-mist-400">
              {profile.about.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-mist-200 pt-7 dark:border-white/10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-400 dark:text-mist-400">
                Areas of interest
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full bg-mist-100 px-3 py-1.5 text-xs font-medium text-ink-700 dark:bg-white/5 dark:text-mist-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {FACTS.map((fact, index) => (
              <Reveal key={fact.label} delay={index * 70} className="card flex gap-4 p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                  <fact.icon size={18} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-400 dark:text-mist-400">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink-800 dark:text-mist-100">
                    {fact.value}
                  </p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={280} className="card bg-gradient-to-br from-ink-900 to-ink-800 p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">
                Working style
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist-200">
                I deliver in small, verifiable increments: a working API, then the interface, then
                production data. Where AI is involved, retrieval remains deterministic so every
                response can be traced to its source, and a defined offline fallback is always
                shipped.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
