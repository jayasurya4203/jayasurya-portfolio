import { useNavigate } from "react-router-dom";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { StatusBadge } from "./ui.jsx";

function initials(title) {
  return title
    .replace(/[^A-Za-z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

export default function ProjectCard({ project, delay = 0 }) {
  const navigate = useNavigate();

  return (
    <Reveal
      as="article"
      delay={delay}
      onClick={() => navigate(`/projects/${project.slug}`)}
      role="link"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter") navigate(`/projects/${project.slug}`);
      }}
      className="card group flex cursor-pointer flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink-900/10 dark:hover:shadow-black/40"
    >
      <div className={`relative h-32 bg-gradient-to-br ${project.accent}`}>
        <div className="absolute inset-0 grid-bg opacity-40" />
        <span className="absolute right-5 top-5 font-mono text-3xl font-semibold tracking-tight text-white/85">
          {initials(project.title)}
        </span>
        <span className="absolute bottom-4 left-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
          {project.category}
        </span>
        <span className="absolute bottom-4 right-5 font-mono text-xs text-white/70">{project.year}</span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold tracking-tight text-ink-900 dark:text-white">
            {project.title}
          </h3>
          <StatusBadge status={project.status} />
        </div>

        <p className="text-sm leading-relaxed text-ink-500 dark:text-mist-400">{project.summary}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-mist-100 px-2 py-1 font-mono text-[11px] text-ink-600 dark:bg-white/5 dark:text-mist-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-mist-200 pt-4 dark:border-white/10">
          <div className="flex items-center gap-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                onClick={(event) => event.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400"
              >
                <ExternalLink size={13} /> Live demo
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                onClick={(event) => event.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-500 hover:text-ink-900 dark:text-mist-400 dark:hover:text-white"
              >
                <Github size={13} /> Code
              </a>
            )}
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-400 transition-colors group-hover:text-brand-600 dark:group-hover:text-brand-400">
            Details <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </Reveal>
  );
}
