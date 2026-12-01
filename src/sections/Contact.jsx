import { useState } from "react";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send, Share2 } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { SectionHeading, SocialLinks } from "../components/ui.jsx";
import { profile } from "../data/profile.js";

const EMPTY = { name: "", email: "", subject: "", message: "" };
const ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`;

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Please enter a valid email.";
    if (!form.subject.trim()) nextErrors.subject = "Please add a subject.";
    if (form.message.trim().length < 10) nextErrors.message = "A little more detail helps me reply properly.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSending(true);
    setStatus(null);
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `[Portfolio] ${form.subject.trim()}`,
          name: form.name.trim(),
          reply_to: form.email.trim(),
          message: form.message.trim(),
        }),
      });
      if (!response.ok) throw new Error(`delivery failed (${response.status})`);
      setForm(EMPTY);
      setStatus({
        kind: "ok",
        text: `Thank you — your message has been delivered to ${profile.email}.`,
      });
    } catch {
      const subject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
      const body = encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}\n`
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({
        kind: "info",
        text: "Direct delivery is unavailable right now — your email client is opening with the message pre-filled. Press send there to deliver it.",
      });
    } finally {
      setSending(false);
    }
  };

  const fieldClass = (field) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink-800 outline-none transition-colors placeholder:text-ink-400 focus:ring-2 dark:bg-white/5 dark:text-mist-100 dark:placeholder:text-mist-400 ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
        : "border-mist-200 focus:border-brand-500 focus:ring-brand-500/15 dark:border-white/10"
    }`;

  const cards = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          number="07 — Contact Me"
          title="Get in touch."
          description="Available for internships, full-time roles and freelance engagements. I respond within one to two business days."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div className="grid grid-cols-1 gap-4">
            {cards.map((card, index) => {
              const content = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                    <card.icon size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-400 dark:text-mist-400">
                      {card.label}
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold text-ink-800 dark:text-mist-100">
                      {card.value}
                    </p>
                  </div>
                </>
              );
              const className =
                "card flex items-center gap-4 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400/60";

              return (
                <Reveal key={card.label} delay={index * 60}>
                  {card.href ? (
                    <a href={card.href} className={className}>
                      {content}
                    </a>
                  ) : (
                    <div className={className}>{content}</div>
                  )}
                </Reveal>
              );
            })}

            <Reveal delay={200}>
              <div className="card flex items-center gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                  <Share2 size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-400 dark:text-mist-400">
                    Professional profiles
                  </p>
                  <SocialLinks className="mt-2" iconSize={16} />
                </div>
              </div>
            </Reveal>

            <Reveal delay={260} className="card bg-gradient-to-br from-ink-900 to-ink-800 p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">
                Availability
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist-200">{profile.availability}.</p>
              <p className="mt-2 text-sm leading-relaxed text-mist-300">
                Open to remote or hybrid roles, internships, freelance engagements and hackathon
                teams.
              </p>
            </Reveal>
          </div>

          <Reveal delay={100} className="card p-7 sm:p-9">
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-mist-300">
                    Name
                  </span>
                  <input
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your name"
                    className={fieldClass("name")}
                  />
                  {errors.name && <span className="mt-1.5 block text-xs text-red-500">{errors.name}</span>}
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-mist-300">
                    Email
                  </span>
                  <input
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@example.com"
                    className={fieldClass("email")}
                  />
                  {errors.email && <span className="mt-1.5 block text-xs text-red-500">{errors.email}</span>}
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-mist-300">
                  Subject
                </span>
                <input
                  value={form.subject}
                  onChange={update("subject")}
                  placeholder="Role opportunity / project idea"
                  className={fieldClass("subject")}
                />
                {errors.subject && <span className="mt-1.5 block text-xs text-red-500">{errors.subject}</span>}
              </label>

              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-mist-300">
                  Message
                </span>
                <textarea
                  value={form.message}
                  onChange={update("message")}
                  rows={5}
                  placeholder="Tell me about the role or the problem you want solved."
                  className={`${fieldClass("message")} resize-y`}
                />
                {errors.message && <span className="mt-1.5 block text-xs text-red-500">{errors.message}</span>}
              </label>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {sending ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
                  {sending ? "Sending…" : "Send Message"}
                </button>
                <p className="text-xs text-ink-400 dark:text-mist-400">
                  Delivered directly to {profile.email}. No data is stored on this site.
                </p>
              </div>

              {status && (
                <p
                  className={`flex items-start gap-2 rounded-xl px-4 py-3 text-sm font-medium ${
                    status.kind === "ok"
                      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "bg-amber-500/10 text-amber-700 dark:text-amber-300"
                  }`}
                >
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                  {status.text}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
