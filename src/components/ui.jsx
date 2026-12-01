import { Github, Instagram, Linkedin } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { profile } from "../data/profile.js";

const SOCIALS = [
  { href: profile.github, label: "GitHub", Icon: Github },
  { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: profile.instagram, label: "Instagram", Icon: Instagram },
];

export function SocialLinks({ iconSize = 17, className = "", bare = false }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {SOCIALS.filter((social) => social.href).map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
          className={
            bare
              ? "grid h-9 w-9 place-items-center rounded-lg text-ink-500 transition-colors hover:bg-mist-100 hover:text-ink-900 dark:text-mist-400 dark:hover:bg-white/5 dark:hover:text-white"
              : "grid h-9 w-9 place-items-center rounded-lg border border-mist-200 bg-white/70 text-ink-600 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:bg-white/5 dark:text-mist-300 dark:hover:border-brand-400 dark:hover:text-brand-400"
          }
        >
          <Icon size={iconSize} />
        </a>
      ))}
    </div>
  );
}

export function SectionHeading({ number, title, description, action, className = "" }) {
  return (
    <Reveal className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${className}`}>
      <div className="max-w-2xl">
        {number && (
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">
            {number}
          </p>
        )}
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl dark:text-white">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-base leading-relaxed text-ink-500 dark:text-mist-400">{description}</p>
        )}
      </div>
      {action}
    </Reveal>
  );
}

const STATUS_STYLES = {
  Live: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 ring-emerald-500/25",
  Completed: "bg-brand-500/12 text-brand-700 dark:text-brand-300 ring-brand-500/25",
  Academic: "bg-amber-500/12 text-amber-700 dark:text-amber-300 ring-amber-500/25",
};

export function StatusBadge({ status, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ring-1 ${
        STATUS_STYLES[status] || STATUS_STYLES.Completed
      } ${className}`}
    >
      {status === "Live" && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
      {status}
    </span>
  );
}

export function Chip({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-mist-200 bg-mist-50 px-2.5 py-1 font-mono text-[11px] font-medium text-ink-700 dark:border-white/10 dark:bg-white/5 dark:text-mist-200 ${className}`}
    >
      {children}
    </span>
  );
}
