import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { achievements, certifications, education, experience, profile } from "../data/profile.js";
import { projects } from "../data/projects.js";
import { skillGroups } from "../data/skills.js";

const QUICK = ["Projects", "Skills", "Experience", "Education", "Contact"];

const tokenize = (text) => text.toLowerCase().match(/[a-z0-9+.#+]+/g) || [];

function bestProject(tokens) {
  let best = null;
  let bestScore = 0;
  for (const project of projects) {
    const haystack = [project.title, project.slug, project.category, project.tagline, project.summary, project.tech.join(" ")]
      .join(" ")
      .toLowerCase();
    const score = tokens.reduce((total, token) => (haystack.includes(token) ? total + 1 : total), 0);
    if (score > bestScore) {
      bestScore = score;
      best = project;
    }
  }
  return { project: best, score: bestScore };
}

function projectReply(project) {
  return {
    text: `${project.title} (${project.year}, ${project.status}) — ${project.summary}`,
    bullets: [`Stack: ${project.tech.join(", ")}`],
    actions: [
      { label: "Full case study", to: `/projects/${project.slug}` },
      project.live ? { label: "Live demo", href: project.live } : null,
      project.github ? { label: "Source code", href: project.github } : null,
    ].filter(Boolean),
  };
}

export function answerQuestion(raw) {
  const q = raw.toLowerCase().trim();
  const tokens = tokenize(q);
  const has = (...words) => words.some((word) => q.includes(word));

  if (!q) return { text: "Please type a question and I will answer from my published work." };

  if (has("hello", "hey", "greetings") || q === "hi") {
    return {
      text: `Hello — I am the portfolio assistant for ${profile.name}. I answer questions about projects, skills, experience, education, certifications and contact details, using only the information published on this site.`,
    };
  }

  if (has("contact", "email", "phone", "reach", "hire", "recruit", "availability", "location", "where is")) {
    return {
      text: `${profile.name} is ${profile.availability.toLowerCase()}. The fastest channels are:`,
      bullets: [`Email — ${profile.email}`, `Phone — ${profile.phone}`, `Based in ${profile.location}`],
      actions: [
        { label: "Email", href: `mailto:${profile.email}` },
        { label: "Contact form", to: "/#contact" },
        profile.linkedin ? { label: "LinkedIn", href: profile.linkedin } : null,
      ].filter(Boolean),
    };
  }

  if (has("resume", "cv")) {
    return {
      text: "The current resume is available as a two-page PDF covering education, skills, selected projects, experience and certifications.",
      actions: [{ label: "Download resume (PDF)", href: profile.resume }],
    };
  }

  if (has("experience", "internship", "employment", "work history", "worked")) {
    return {
      text: "Professional and institutional experience, most recent first:",
      bullets: experience.map((job) => `${job.role} — ${job.company}, ${job.period} (${job.location})`),
    };
  }

  if (has("education", "degree", "college", "university", "school", "cgpa", "studying", "qualification")) {
    return {
      text: "Academic background:",
      bullets: education.map((item) => `${item.qualification} — ${item.institution}, ${item.period}`),
    };
  }

  if (has("certification", "certificate", "course")) {
    return {
      text: "Certifications held:",
      bullets: certifications.map((item) => `${item.name} — ${item.issuer} (${item.note})`),
    };
  }

  if (has("achievement", "award", "recognition", "selected")) {
    return {
      text: "Selected achievements:",
      bullets: achievements.map((item) => `${item.title} (${item.year}) — ${item.detail}`),
    };
  }

  if (has("skill", "stack", "technolog", "framework", "language", "tool")) {
    return {
      text: "The technology stack, grouped by responsibility:",
      bullets: skillGroups.map((group) => `${group.title}: ${group.items.join(", ")}`),
    };
  }

  if (has("about", "who are", "introduce", "yourself", "who is")) {
    return {
      text: profile.intro,
      bullets: [profile.summary],
      actions: [{ label: "About section", to: "/#about" }],
    };
  }

  const { project, score } = bestProject(tokens);
  const askingProjects = has("project", "built", "portfolio", "demo", "deploy");
  if (project && (score >= 3 || (askingProjects && score >= 2))) return projectReply(project);

  if (askingProjects || has("what can", "rag", "ai ")) {
    if (project && score >= 2) return projectReply(project);
    return {
      text: `${projects.length} projects have been delivered across AI/ML, full-stack web, IoT and Android; ${
        projects.filter((item) => item.status === "Live").length
      } of them are running in production today. Some of the most substantial:`,
      bullets: projects.slice(0, 4).map((item) => `${item.title} — ${item.tagline}`),
      actions: [{ label: "Browse all projects", to: "/#projects" }],
    };
  }

  return {
    text: "I can answer from the published portfolio: projects, skills, experience, education, certifications, achievements, resume and contact details. For example: “Which projects use RAG?” or “What was the GVMC internship?”",
  };
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: `Hello — I am ${profile.firstName}'s portfolio assistant. Ask me about projects, skills, experience, education or how to get in touch.`,
    },
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, thinking, open]);

  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const ask = (question) => {
    const trimmed = question.trim();
    if (!trimmed || thinking) return;
    setInput("");
    setMessages((current) => [...current, { role: "user", text: trimmed }]);
    setThinking(true);
    window.setTimeout(() => {
      setMessages((current) => [...current, { role: "bot", ...answerQuestion(trimmed) }]);
      setThinking(false);
    }, 420);
  };

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Portfolio assistant"
          className="card fixed bottom-24 right-4 z-50 flex w-[min(calc(100vw-2rem),380px)] flex-col overflow-hidden shadow-2xl shadow-ink-950/20 sm:right-6"
        >
          <div className="flex items-center gap-3 border-b border-mist-200 bg-gradient-to-r from-ink-900 to-ink-800 px-4 py-3 dark:border-white/10">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white">
              <Bot size={17} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-white">Portfolio Assistant</p>
              <p className="text-[11px] text-mist-400">Answers from published work only</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="grid h-8 w-8 place-items-center rounded-lg text-mist-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          <div ref={scrollRef} className="h-80 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((message, index) => (
              <div key={index} className={message.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    message.role === "user"
                      ? "rounded-br-sm bg-brand-600 text-white"
                      : "rounded-bl-sm bg-mist-100 text-ink-700 dark:bg-white/5 dark:text-mist-200"
                  }`}
                >
                  <p>{message.text}</p>
                  {message.bullets?.length > 0 && (
                    <ul className="mt-2 space-y-1.5">
                      {message.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2">
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brand-500" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {message.actions?.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {message.actions.map((action) =>
                        action.to ? (
                          <Link
                            key={action.label}
                            to={action.to}
                            onClick={() => setOpen(false)}
                            className="rounded-full border border-brand-500/40 px-2.5 py-1 text-[11px] font-semibold text-brand-600 transition-colors hover:bg-brand-500/10 dark:text-brand-300"
                          >
                            {action.label}
                          </Link>
                        ) : (
                          <a
                            key={action.label}
                            href={action.href}
                            {...(action.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                            className="rounded-full border border-brand-500/40 px-2.5 py-1 text-[11px] font-semibold text-brand-600 transition-colors hover:bg-brand-500/10 dark:text-brand-300"
                          >
                            {action.label}
                          </a>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {thinking && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm bg-mist-100 px-3.5 py-2.5 text-[13px] text-ink-500 dark:bg-white/5 dark:text-mist-300">
                  Checking the portfolio…
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-mist-200 px-3 pb-3 pt-2.5 dark:border-white/10">
            <div className="flex flex-wrap gap-1.5">
              {QUICK.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => ask(chip)}
                  className="rounded-full bg-mist-100 px-2.5 py-1 text-[11px] font-semibold text-ink-600 transition-colors hover:bg-brand-500/10 hover:text-brand-600 dark:bg-white/5 dark:text-mist-300 dark:hover:text-brand-300"
                >
                  {chip}
                </button>
              ))}
            </div>
            <form
              className="mt-2 flex items-center gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                ask(input);
              }}
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about projects, skills, experience…"
                aria-label="Message the portfolio assistant"
                className="min-w-0 flex-1 rounded-xl border border-mist-200 bg-white px-3 py-2.5 text-[13px] text-ink-800 outline-none transition-colors placeholder:text-ink-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 dark:border-white/10 dark:bg-white/5 dark:text-mist-100 dark:placeholder:text-mist-400"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-600 text-white transition-colors hover:bg-brand-700"
              >
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        className="fixed bottom-6 right-4 z-50 grid h-13 w-13 place-items-center rounded-full bg-brand-600 p-3.5 text-white shadow-xl shadow-brand-600/30 transition-all hover:-translate-y-0.5 hover:bg-brand-700 sm:right-6"
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
      </button>
    </>
  );
}
