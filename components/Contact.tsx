"use client";

import { ExternalLink, GitBranch, Mail, MapPin } from "lucide-react";
import { useState } from "react";

const contactCards = [
  {
    title: "Email",
    subtitle: "Write directly",
    detail: "aayushgarg711@gmail.com",
    href: "mailto:aayushgarg711@gmail.com",
    icon: Mail,
  },
  {
    title: "GitHub",
    subtitle: "Browse source",
    detail: "github.com/ayushgarg02",
    href: "https://github.com/ayushgarg02",
    icon: GitBranch,
  },
  {
    title: "LinkedIn",
    subtitle: "Connect professionally",
    detail: "linkedin.com/in/ayush711",
    href: "https://linkedin.com/in/ayush711",
    icon: ExternalLink,
  },
  {
    title: "Location",
    subtitle: "Meerut, India",
    detail: "Open in Google Maps",
    href: "https://www.google.com/maps/search/?api=1&query=Meerut%2C+India",
    icon: MapPin,
  },
];

type FormErrors = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
};

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [externalError, setExternalError] = useState<string | null>(null);

  function validate() {
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = "Full name is required.";
    if (!email.trim()) nextErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (!subject.trim()) nextErrors.subject = "Subject is required.";
    if (!message.trim()) nextErrors.message = "Message cannot be empty.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setExternalError(null);
    if (!validate()) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!res.ok) {
        const payload = await res.json();
        throw new Error(payload?.error || "Failed to send message.");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setErrors({});
    } catch (err) {
      setStatus("error");
      setExternalError(err instanceof Error ? err.message : "Failed to send message. Please try again later.");
    }
  }

  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold mb-4">Contact</h2>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1.7fr]">
        <div className="space-y-4">
          {contactCards.map((card) => {
            const Icon = card.icon;
            return (
              <a
                key={card.title}
                href={card.href}
                target="_blank"
                rel="noreferrer"
                className="group block rounded-3xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:bg-white/10 hover:shadow-[0_20px_60px_rgba(56,189,248,0.12)]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-950/70 text-sky-300 transition group-hover:bg-sky-300 group-hover:text-slate-950">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{card.title}</p>
                    <p className="mt-2 text-base font-semibold text-white">{card.subtitle}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-slate-300">{card.detail}</p>
              </a>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-[0_35px_80px_rgba(15,23,42,0.25)]">
          {status === "success" && (
            <div className="mb-6 rounded-3xl bg-emerald-700/15 px-4 py-3 text-sm text-emerald-200">
              Message sent successfully.
            </div>
          )}

          {status === "error" && externalError && (
            <div className="mb-6 rounded-3xl bg-rose-700/15 px-4 py-3 text-sm text-rose-200">
              {externalError}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              <span>Full Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-sky-300"
                placeholder="Your name"
                aria-invalid={!!errors.name}
              />
              {errors.name && <span className="text-xs text-rose-300">{errors.name}</span>}
            </label>

            <label className="space-y-2 text-sm text-slate-300">
              <span>Email</span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-sky-300"
                placeholder="you@example.com"
                aria-invalid={!!errors.email}
              />
              {errors.email && <span className="text-xs text-rose-300">{errors.email}</span>}
            </label>
          </div>

          <label className="mt-4 space-y-2 text-sm text-slate-300">
            <span>Subject</span>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-sky-300"
              placeholder="Project, freelance or collaboration"
              aria-invalid={!!errors.subject}
            />
            {errors.subject && <span className="text-xs text-rose-300">{errors.subject}</span>}
          </label>

          <label className="mt-4 space-y-2 text-sm text-slate-300">
            <span>Message</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-sky-300"
              placeholder="Tell me about your project, timeline, or role."
              aria-invalid={!!errors.message}
            />
            {errors.message && <span className="text-xs text-rose-300">{errors.message}</span>}
          </label>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-400">I reply to most messages within 48 hours.</p>
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "loading" ? "Sending..." : "Send message"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
