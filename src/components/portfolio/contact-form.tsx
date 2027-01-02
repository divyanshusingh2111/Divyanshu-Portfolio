"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Loader2, AlertCircle } from "lucide-react";
import { canSendDirectly, contactMailto, CONTACT_EMAIL, sendContactMessage, type ContactMessage } from "@/lib/contact";

type Status = "idle" | "sending" | "success" | "handoff" | "error";

const inputBase =
  "w-full rounded-[12px] border border-border bg-cream/60 px-4 py-3 text-[14px] text-ink placeholder:text-ink-faint/70 outline-none transition-all duration-200 focus:border-terra/60 focus:bg-card focus:ring-4 focus:ring-terra/10 aria-invalid:border-destructive/60";

const fieldLabel = "font-mono-x text-[10px] font-bold tracking-[0.18em] uppercase text-ink-soft mb-2 block";

/** One tap fills the subject, so visitors can start with the message. */
const TOPICS = ["Full-time role", "Freelance project", "Portfolio feedback"];

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [invalid, setInvalid] = useState<keyof ContactMessage | null>(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (invalid === key) {
      setInvalid(null);
      setError(null);
      setStatus("idle");
    }
  };

  const values: ContactMessage = {
    name: form.name.trim(),
    email: form.email.trim(),
    subject: form.subject.trim(),
    message: form.message.trim(),
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    // Real people never see this field, so anything in it came from a bot.
    if (new FormData(e.currentTarget).get("website")) return;

    const problem: [keyof ContactMessage, string] | null =
      values.name.length < 2
        ? ["name", "Please enter your name."]
        : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)
          ? ["email", "Please enter a valid email address so I can reply."]
          : values.message.length < 10
            ? ["message", "Please write a message of at least 10 characters."]
            : null;
    if (problem) {
      setStatus("error");
      setInvalid(problem[0]);
      setError(problem[1]);
      document.getElementById(`cf-${problem[0]}`)?.focus();
      return;
    }

    if (!canSendDirectly) {
      setInvalid(null);
      setError(null);
      setStatus("handoff");
      window.location.assign(contactMailto(values));
      return;
    }

    setStatus("sending");
    setInvalid(null);
    setError(null);
    try {
      await sendContactMessage(values);
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Your message could not be sent from here.");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto max-w-[560px] rounded-[22px] border border-leaf/30 bg-leaf-soft p-8 text-center"
        role="status"
      >
        <span className="mx-auto mb-4 inline-flex size-12 items-center justify-center rounded-full bg-leaf/15">
          <motion.svg viewBox="0 0 24 24" className="size-6 text-leaf" fill="none" aria-hidden="true">
            <motion.path
              d="M5 12.5 10 17.5 19 7"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            />
          </motion.svg>
        </span>
        <p className="font-display font-semibold text-[19px] text-ink">Message received.</p>
        <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
          Thanks for reaching out — I&apos;ll get back to you within 24–48 hours.
        </p>
        <p className="mt-4 font-script text-[22px] text-leaf">— Divyanshu</p>
        <button
          onClick={() => {
            setStatus("idle");
            setForm({ name: "", email: "", subject: "", message: "" });
          }}
          className="mt-6 font-mono-x text-[11px] font-bold tracking-[0.14em] uppercase text-ink-soft underline decoration-ink/25 underline-offset-4 hover:text-terra hover:decoration-terra transition-colors"
        >
          [ Send another message ]
        </button>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="mx-auto w-full max-w-[620px] rounded-[22px] border border-border/80 bg-card p-5 text-left sm:p-6 md:p-8 shadow-[0_24px_60px_-32px_rgba(30,32,34,0.3)]"
      aria-label="Contact form"
      noValidate
    >
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="flex items-center justify-between gap-4 mb-6">
        <p className="font-mono-x text-[10px] font-bold tracking-[0.2em] uppercase text-ink-faint">
          ● DIRECT MESSAGE
        </p>
        <p className="font-mono-x text-[9.5px] tracking-[0.16em] uppercase text-ink-faint/70 hidden sm:block">
          REPLIES IN 24–48H
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={fieldLabel}>
            Your Name
          </label>
          <input
            id="cf-name"
            aria-invalid={invalid === "name"}
            aria-describedby={invalid === "name" ? "cf-error" : undefined}
            name="name"
            required
            minLength={2}
            value={form.name}
            onChange={set("name")}
            placeholder="Jane Cooper"
            className={inputBase}
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="cf-email" className={fieldLabel}>
            Your Email
          </label>
          <input
            id="cf-email"
            aria-invalid={invalid === "email"}
            aria-describedby={invalid === "email" ? "cf-error" : undefined}
            name="email"
            type="email"
            required
            value={form.email}
            onChange={set("email")}
            placeholder="jane@company.com"
            className={inputBase}
            autoComplete="email"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="cf-subject" className={fieldLabel}>
          Subject <span className="text-ink-faint/60 normal-case tracking-normal">[optional]</span>
        </label>
        <input
          id="cf-subject"
          name="subject"
          value={form.subject}
          onChange={set("subject")}
          placeholder="Product design opportunity"
          className={inputBase}
        />
        <div role="group" aria-label="Suggested subjects" className="mt-3 flex flex-wrap gap-2">
          {TOPICS.map((topic) => {
            const on = form.subject === topic;
            return (
              <button
                key={topic}
                type="button"
                aria-pressed={on}
                onClick={() => setForm((f) => ({ ...f, subject: on ? "" : topic }))}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-[12.5px] font-medium transition-all duration-200 active:scale-95 ${
                  on ? "border-terra bg-terra-soft text-terra-deep" : "border-border text-ink-soft hover:border-terra/50 hover:text-terra"
                }`}
              >
                {on && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 20 }}>
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </motion.span>
                )}
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="cf-message" className={fieldLabel}>
          Message
        </label>
        <textarea
          id="cf-message"
            aria-invalid={invalid === "message"}
            aria-describedby={invalid === "message" ? "cf-error" : undefined}
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={4}
          value={form.message}
          onChange={set("message")}
          placeholder="Tell me about your project, timeline, and what you're looking for…"
          className={`${inputBase} resize-y min-h-[110px]`}
        />
        <p className="mt-1.5 text-right font-mono-x text-[9.5px] tracking-wide text-ink-faint/60">
          {form.message.length}/2000
        </p>
      </div>

      <AnimatePresence>
        {status === "error" && error && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 flex items-start gap-2 rounded-[10px] border border-destructive/25 bg-destructive/5 px-4 py-3 text-[13px] text-destructive"
            role="alert"
          >
            <AlertCircle className="size-4 mt-0.5 shrink-0" />
            <span id="cf-error">
              {error}
              {!invalid && (
                <>
                  {" "}
                  <a href={contactMailto(values)} className="font-semibold underline underline-offset-4">
                    Send it from your email app instead
                  </a>
                  . Your text is already filled in.
                </>
              )}
            </span>
          </motion.p>
        )}
      </AnimatePresence>

      {status === "handoff" && (
        <p
          className="mt-4 rounded-[10px] border border-leaf/30 bg-leaf-soft px-4 py-3 text-[13px] leading-relaxed text-ink"
          role="status"
        >
          Your email app should now be open with this message filled in. Press send there to finish. If
          nothing opened, write to{" "}
          <span className="font-semibold break-all">{CONTACT_EMAIL}</span>.
        </p>
      )}

      <button
        type="submit"
        data-magnetic
        disabled={status === "sending"}
        className="group mt-5 inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-terra text-white text-[14px] font-semibold h-12 pl-6 pr-5 transition-all duration-300 hover:bg-terra-deep hover:shadow-[0_14px_36px_-12px_rgba(224,106,59,0.6)] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send Message
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </>
        )}
      </button>
    </motion.form>
  );
}
