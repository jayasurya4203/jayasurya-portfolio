import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../lib/theme.jsx";
import { profile } from "../data/profile.js";
import { SocialLinks } from "./ui.jsx";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      setActive("");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  const target = (href) => (pathname === "/" ? href : `/${href}`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-mist-200 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/85"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={36}
            height={36}
            className="h-9 w-9 rounded-xl object-cover shadow-lg shadow-brand-600/25"
          />
          <span className="hidden flex-col sm:flex">
            <span className="text-sm font-semibold tracking-tight text-ink-900 dark:text-white">
              {profile.name}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-400 dark:text-mist-400">
              {profile.title}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              to={target(link.href)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active === link.href
                  ? "text-brand-600 dark:text-brand-400"
                  : "text-ink-500 hover:text-ink-900 dark:text-mist-400 dark:hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SocialLinks bare iconSize={18} className="gap-0.5" />
          <button
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="grid h-9 w-9 place-items-center rounded-lg text-ink-500 transition-colors hover:bg-mist-100 hover:text-ink-900 dark:text-mist-400 dark:hover:bg-white/5 dark:hover:text-white"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href={profile.resume}
            download
            className="hidden items-center gap-2 rounded-lg bg-ink-900 px-3.5 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-ink-950 sm:flex"
          >
            <Download size={15} />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="grid h-9 w-9 place-items-center rounded-lg text-ink-700 hover:bg-mist-100 dark:text-mist-200 dark:hover:bg-white/5 lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-mist-200 bg-white/95 backdrop-blur-xl lg:hidden dark:border-white/10 dark:bg-ink-950/95">
          <nav className="container-page grid gap-1 py-4">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                to={target(link.href)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 transition-colors hover:bg-mist-100 dark:text-mist-200 dark:hover:bg-white/5"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={profile.resume}
              download
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-3 py-2.5 text-sm font-semibold text-white"
            >
              <Download size={15} /> Download Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
