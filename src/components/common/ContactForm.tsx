"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { Button } from "@/components/common/Button";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";

export function ContactForm() {
  const { t } = useLanguage();
  const f = t.pages.contact.form;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topicIndex, setTopicIndex] = useState(0);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedTopic = f.topics[topicIndex] ?? f.topics[0];

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border-2 border-emerald-200 bg-emerald-50/70 p-8 text-center space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-md">
          <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
        </div>
        <h3 className="font-display text-2xl font-bold text-slate-900">
          {f.thankYou(name)}
        </h3>
        <p className="text-slate-600 max-w-md mx-auto">
          {f.thankYouBody(selectedTopic)}{" "}
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="font-bold text-emerald-700 underline"
          >
            {siteConfig.contactEmail}
          </a>
          .
        </p>
        <div className="pt-2">
          <Button
            variant="outline"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setMessage("");
            }}
          >
            {f.sendAnother}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-display text-sm font-bold text-slate-800"
          >
            {f.nameLabel}
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={f.namePlaceholder}
            className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-display text-sm font-bold text-slate-800"
          >
            {f.emailLabel}
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={f.emailPlaceholder}
            className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="mb-1.5 block font-display text-sm font-bold text-slate-800"
        >
          {f.topicLabel}
        </label>
        <select
          id="contact-topic"
          value={topicIndex}
          onChange={(e) => setTopicIndex(Number(e.target.value))}
          className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-sky-400 focus:outline-none"
        >
          {f.topics.map((topic, idx) => (
            <option key={topic} value={idx}>
              {topic}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-display text-sm font-bold text-slate-800"
        >
          {f.messageLabel}
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={f.messagePlaceholder}
          className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Mail className="h-4 w-4 text-sky-500" aria-hidden="true" />
          <span>
            {f.directEmail} {siteConfig.contactEmail}
          </span>
        </p>
        <Button type="submit" variant="primary">
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{f.submitBtn}</span>
        </Button>
      </div>
    </form>
  );
}
