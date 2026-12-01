import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data/profile.js";
import { SocialLinks } from "./ui.jsx";

const QUICK = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-mist-200 bg-white dark:border-white/10 dark:bg-ink-950">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-indigo-600 font-mono text-sm font-semibold text-white">
              JM
            </span>
            <span className="text-sm font-semibold text-ink-900 dark:text-white">{profile.name}</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-500 dark:text-mist-400">
            Full Stack Developer and AI/ML enthusiast building grounded, production-style web
            applications. Based in {profile.location}.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-ink-500 dark:text-mist-400">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-mist-200 px-3 py-1.5 dark:border-white/10">
              <Mail size={13} /> {profile.email}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-mist-200 px-3 py-1.5 dark:border-white/10">
              <Phone size={13} /> {profile.phone}
            </span>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-400 dark:text-mist-400">
            Navigate
          </p>
          <ul className="mt-4 space-y-2.5">
            {QUICK.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="text-sm text-ink-500 transition-colors hover:text-brand-600 dark:text-mist-400 dark:hover:text-brand-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-400 dark:text-mist-400">
            Elsewhere
          </p>
          <SocialLinks className="mt-4" iconSize={16} />
          <ul className="mt-4 space-y-2.5">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 text-sm text-ink-500 transition-colors hover:text-brand-600 dark:text-mist-400 dark:hover:text-brand-400"
              >
                <Mail size={15} /> Email me
              </a>
            </li>
            <li>
              <span className="inline-flex items-center gap-2 text-sm text-ink-500 dark:text-mist-400">
                <MapPin size={15} /> {profile.location}
              </span>
            </li>
          </ul>
          <a
            href={profile.resume}
            download
            className="mt-5 inline-flex items-center gap-2 rounded-lg border border-mist-200 px-3.5 py-2 text-xs font-semibold text-ink-700 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:text-mist-200 dark:hover:text-brand-400"
          >
            Download Resume
          </a>
        </div>
      </div>

      <div className="border-t border-mist-200 dark:border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between dark:text-mist-400">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with React, Vite and Tailwind CSS.
          </p>
          <p>
            Designed and developed by {profile.name} — {profile.title} · {profile.subtitle}
          </p>
        </div>
      </div>
    </footer>
  );
}
