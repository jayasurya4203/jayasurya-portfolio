import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center px-6 pt-24 pb-20 text-center">
      <div className="max-w-md">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
          <Compass size={26} />
        </span>
        <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink-400 dark:text-mist-400">
          404 — nothing here
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900 dark:text-white">
          That page took a wrong turn.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-500 dark:text-mist-400">
          The link may be outdated, or the project moved. Head back and browse the portfolio instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
          >
            <ArrowLeft size={15} /> Back to portfolio
          </Link>
          <Link
            to="/#projects"
            className="inline-flex items-center rounded-xl border border-mist-200 px-5 py-3 text-sm font-bold text-ink-700 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:text-mist-200"
          >
            View projects
          </Link>
        </div>
      </div>
    </section>
  );
}
