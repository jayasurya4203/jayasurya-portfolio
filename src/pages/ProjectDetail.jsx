import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ExternalLink,
  Github,
  Lightbulb,
  Target,
  Wrench,
  Zap,
} from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { StatusBadge } from "../components/ui.jsx";
import { getProject, projects } from "../data/projects.js";
import NotFound from "./NotFound.jsx";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    if (project) document.title = `${project.title} — Jayasurya Mangali`;
    return () => {
      document.title = "Jayasurya Mangali — Full Stack Developer | AI/ML Enthusiast";
    };
  }, [project]);

  if (!project) return <NotFound />;

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="pt-24 pb-20 sm:pt-28">
      <div className="container-page">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink-500 transition-colors hover:text-brand-600 dark:text-mist-400 dark:hover:text-brand-400"
        >
          <ArrowLeft size={15} /> All projects
        </Link>

        <Reveal className={`mt-7 overflow-hidden rounded-3xl bg-gradient-to-br ${project.accent}`}>
          <div className="relative px-7 py-12 sm:px-12 sm:py-14">
            <div className="absolute inset-0 grid-bg opacity-40" />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-3 text-white/90">
                <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]">
                  {project.category}
                </span>
                <StatusBadge status={project.status} />
                <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                  <Calendar size={13} /> {project.year}
                </span>
              </div>

              <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                {project.tagline}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-ink-950 transition-transform hover:-translate-y-0.5"
                  >
                    <ExternalLink size={15} /> Live demo
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20"
                  >
                    <Github size={15} /> View source
                  </a>
                )}
                {project.note && (
                  <span className="inline-flex items-center rounded-xl border border-white/20 px-4 py-3 text-xs font-semibold text-white/85">
                    {project.note}
                  </span>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="grid gap-6">
            <Reveal className="card p-7 sm:p-8">
              <p className="text-lg leading-relaxed text-ink-700 dark:text-mist-200">
                {project.summary}
              </p>
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2">
              <Reveal delay={60} className="card p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-red-500/10 text-red-600 dark:text-red-400">
                    <Target size={16} />
                  </span>
                  <h2 className="text-base font-bold tracking-tight text-ink-900 dark:text-white">
                    The problem
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-500 dark:text-mist-400">
                  {project.problem}
                </p>
              </Reveal>

              <Reveal delay={120} className="card p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Lightbulb size={16} />
                  </span>
                  <h2 className="text-base font-bold tracking-tight text-ink-900 dark:text-white">
                    The solution
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-500 dark:text-mist-400">
                  {project.solution}
                </p>
              </Reveal>
            </div>

            <Reveal delay={160} className="card p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400">
                  <Zap size={16} />
                </span>
                <h2 className="text-base font-bold tracking-tight text-ink-900 dark:text-white">
                  Key features
                </h2>
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-3 rounded-xl bg-mist-50 p-4 text-sm leading-relaxed text-ink-600 dark:bg-white/5 dark:text-mist-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={200} className="card p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Wrench size={16} />
                </span>
                <h2 className="text-base font-bold tracking-tight text-ink-900 dark:text-white">
                  My contribution
                </h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-500 dark:text-mist-400">
                {project.contribution}
              </p>
            </Reveal>
          </div>

          <aside className="grid content-start gap-6">
            <Reveal delay={80} className="card p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-400 dark:text-mist-400">
                Project facts
              </p>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-400 dark:text-mist-400">Status</dt>
                  <dd className="font-semibold text-ink-800 dark:text-mist-100">{project.status}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-400 dark:text-mist-400">Year</dt>
                  <dd className="font-semibold text-ink-800 dark:text-mist-100">{project.year}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-400 dark:text-mist-400">Category</dt>
                  <dd className="font-semibold text-ink-800 dark:text-mist-100">{project.category}</dd>
                </div>
                {project.live && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-400 dark:text-mist-400">Deployment</dt>
                    <dd className="font-semibold text-ink-800 dark:text-mist-100">Live</dd>
                  </div>
                )}
                {project.github ? (
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-400 dark:text-mist-400">Source</dt>
                    <dd>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="link-underline font-semibold text-brand-600 dark:text-brand-400"
                      >
                        Public repo
                      </a>
                    </dd>
                  </div>
                ) : (
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-400 dark:text-mist-400">Source</dt>
                    <dd className="font-semibold text-ink-800 dark:text-mist-100">Not public</dd>
                  </div>
                )}
              </dl>
            </Reveal>

            <Reveal delay={140} className="card p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-400 dark:text-mist-400">
                Tech stack
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-mist-100 px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink-700 dark:bg-white/5 dark:text-mist-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>

            {project.highlights?.length > 0 && (
              <Reveal delay={200} className="card bg-gradient-to-br from-ink-900 to-ink-800 p-7 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">
                  Highlights
                </p>
                <dl className="mt-5 space-y-4">
                  {project.highlights.map((item) => (
                    <div key={item.label}>
                      <dt className="text-[11px] font-medium uppercase tracking-wider text-mist-400">
                        {item.label}
                      </dt>
                      <dd className="mt-0.5 font-mono text-base font-semibold text-white">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}
          </aside>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {[previous, next].map((item, idx) => (
            <Link
              key={item.slug}
              to={`/projects/${item.slug}`}
              className="card group flex items-center justify-between gap-4 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-ink-900/5"
            >
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400 dark:text-mist-400">
                  {idx === 0 ? "Previous project" : "Next project"}
                </span>
                <p className="mt-1.5 truncate text-base font-bold text-ink-900 dark:text-white">
                  {item.title}
                </p>
              </div>
              {idx === 0 ? (
                <ArrowLeft size={18} className="shrink-0 text-ink-400 transition-colors group-hover:text-brand-600" />
              ) : (
                <ArrowRight size={18} className="shrink-0 text-ink-400 transition-colors group-hover:text-brand-600" />
              )}
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
