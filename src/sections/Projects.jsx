import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { SectionHeading } from "../components/ui.jsx";
import { categories, projects } from "../data/projects.js";

export default function Projects() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      if (!matchesCategory) return false;
      if (!needle) return true;
      return [project.title, project.summary, project.tech.join(" "), project.category]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [category, query]);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          number="03 — Projects"
          title="Selected projects and deployed systems."
          description="Eighteen projects across AI/ML, full-stack web, IoT and Android. Each entry documents the problem addressed, the solution delivered and my specific contribution."
          action={
            <div className="relative w-full sm:w-64">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects or tech"
                className="w-full rounded-xl border border-mist-200 bg-white py-2.5 pl-9 pr-9 text-sm text-ink-800 outline-none transition-colors placeholder:text-ink-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 dark:border-white/10 dark:bg-white/5 dark:text-mist-100 dark:placeholder:text-mist-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700 dark:hover:text-white"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          }
        />

        <div className="mt-10 flex flex-wrap items-center gap-2">
          <span className="mr-1 hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-400 sm:inline-flex dark:text-mist-400">
            <SlidersHorizontal size={14} /> Filter
          </span>
          {categories.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  active
                    ? "bg-brand-600 text-white shadow-lg shadow-brand-600/25"
                    : "border border-mist-200 bg-white text-ink-600 hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:bg-white/5 dark:text-mist-300 dark:hover:text-brand-400"
                }`}
              >
                {item}
              </button>
            );
          })}
          <span className="ml-auto text-xs font-medium text-ink-400 dark:text-mist-400">
            {filtered.length} of {projects.length} projects
          </span>
        </div>

        {filtered.length ? (
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, index) => (
              <ProjectCard key={project.slug} project={project} delay={(index % 3) * 80} />
            ))}
          </div>
        ) : (
          <Reveal className="card mt-9 flex flex-col items-center gap-3 p-14 text-center">
            <Search size={26} className="text-ink-300 dark:text-ink-600" />
            <p className="text-base font-semibold text-ink-800 dark:text-mist-100">
              No projects match that filter
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="mt-1 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Reset filters
            </button>
          </Reveal>
        )}
      </div>
    </section>
  );
}
