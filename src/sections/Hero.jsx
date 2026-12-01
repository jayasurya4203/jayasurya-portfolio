import { Link } from "react-router-dom";
import { ArrowRight, Download, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { useTyping } from "../lib/useTyping.js";
import { profile } from "../data/profile.js";
import Reveal from "../components/Reveal.jsx";
import { SocialLinks } from "../components/ui.jsx";

const FLOATING = [
  { label: "React.js", className: "left-[-18px] top-10" },
  { label: "Python", className: "right-[-14px] top-1/3" },
  { label: "AI / ML", className: "left-[-8px] bottom-16" },
  { label: "Flask", className: "right-[-6px] bottom-8" },
];

export default function Hero() {
  const typed = useTyping(profile.roles);

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="absolute inset-0 grid-bg" />
      <div className="glow pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px]" />
      <div className="glow pointer-events-none absolute bottom-[-30%] left-[-15%] h-[420px] w-[420px]" />

      <div className="container-page relative grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="min-w-0">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-mist-200 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-ink-600 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-mist-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-7 font-mono text-sm text-ink-400 dark:text-mist-400">Hello, I&apos;m</p>
            <h1 className="mt-2 text-5xl font-extrabold leading-[1.03] tracking-tight text-ink-900 sm:text-6xl lg:text-7xl dark:text-white">
              {profile.firstName}
              <br />
              <span className="bg-gradient-to-r from-brand-600 via-indigo-500 to-sky-500 bg-clip-text text-transparent dark:from-brand-400 dark:via-indigo-300 dark:to-sky-300">
                Mangali
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg font-semibold text-ink-700 sm:text-xl dark:text-mist-200">
              <span className="inline-flex items-center gap-2 text-brand-600 dark:text-brand-400">
                <Sparkles size={18} /> {profile.title}
              </span>
              <span className="text-ink-300 dark:text-ink-600">|</span>
              <span className="font-mono text-base text-ink-600 sm:text-lg dark:text-mist-300">
                {typed}
                <span className="caret ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 bg-brand-500 align-middle" />
              </span>
            </p>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-500 dark:text-mist-400">
              {profile.summary}
            </p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:-translate-y-0.5 hover:bg-brand-700"
              >
                View My Projects <ArrowRight size={16} />
              </Link>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 dark:bg-white dark:text-ink-950"
              >
                <Download size={16} /> Download Resume
              </a>
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-mist-200 bg-white/60 px-5 py-3 text-sm font-semibold text-ink-700 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:bg-white/5 dark:text-mist-200 dark:hover:text-brand-400"
              >
                Contact Me
              </Link>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-500 dark:text-mist-400">
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} /> {profile.location}
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-brand-600 dark:hover:text-brand-400"
              >
                <Mail size={15} /> {profile.email}
              </a>
              <a
                href={`tel:${profile.phone}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-brand-600 dark:hover:text-brand-400"
              >
                <Phone size={15} /> {profile.phone}
              </a>
              <SocialLinks iconSize={15} className="gap-1.5" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative min-w-0">
          <div className="relative mx-auto max-w-md">
            <div className="card float-slow overflow-hidden p-1">
              <div className="rounded-2xl bg-gradient-to-br from-ink-900 via-ink-850 to-ink-950 p-6">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-3 font-mono text-[11px] text-mist-400">profile.js</span>
                </div>
                <pre className="mt-5 overflow-x-auto font-mono text-[12.5px] leading-relaxed text-mist-300">
{`const developer = {
  name: "${profile.name}",
  role: "${profile.title}",
  focus: "${profile.subtitle}",
  stack: ["React", "Python", "Flask", "AI/ML"],
  location: "Andhra Pradesh, IN",
  building: [
    "grounded AI systems",
    "clean full-stack products",
    "explainable recommendations",
  ],
};`}
                </pre>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["React", "Python", "AI/ML", "Flask"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-brand-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {FLOATING.map((chip) => (
              <span
                key={chip.label}
                className={`absolute hidden rounded-xl border border-mist-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-ink-700 shadow-lg md:block dark:border-white/10 dark:bg-ink-900 dark:text-mist-200 ${chip.className}`}
              >
                {chip.label}
              </span>
            ))}
          </div>

          <dl className="mx-auto mt-10 grid max-w-md grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-none">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="card px-4 py-4 text-center">
                <dt className="text-2xl font-bold tracking-tight text-brand-600 dark:text-brand-400">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-[11px] font-medium uppercase tracking-wider text-ink-400 dark:text-mist-400">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
