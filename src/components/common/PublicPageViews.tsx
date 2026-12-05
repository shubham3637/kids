"use client";

import {
  BookOpen,
  CheckCircle2,
  Clock,
  EyeOff,
  Heart,
  HeartHandshake,
  Home,
  Lock,
  Mail,
  Palette,
  ShieldCheck,
  Smile,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { ContactForm } from "@/components/common/ContactForm";
import { PageBanner } from "@/components/layout/PageBanner";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";

const aboutValueMeta = [
  { tone: "coral" as const, icon: Sparkles },
  { tone: "sunny" as const, icon: Heart },
  { tone: "mint" as const, icon: Palette },
  { tone: "sky" as const, icon: ShieldCheck },
];

export function AboutPageView() {
  const { t } = useLanguage();
  const a = t.pages.about;

  return (
    <div>
      <PageBanner
        eyebrow={a.eyebrow}
        title={a.title}
        description={a.description}
        emoji="🦉"
        tone="sunny"
        breadcrumbs={[{ label: a.breadcrumb }]}
      />

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-3xl border-2 border-amber-100 bg-white p-6 sm:p-10 kiddo-shadow space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-3.5 py-1 text-xs font-extrabold text-rose-700">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>{a.pill}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {a.storyHeading}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {a.storyP1}
            </p>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {a.storyP2}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {a.values.map((item, idx) => {
              const meta = aboutValueMeta[idx] ?? aboutValueMeta[0];
              const Icon = meta.icon;
              return (
                <Card key={item.title} tone={meta.tone}>
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Icon className="h-6 w-6 text-slate-800" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.text}
                  </p>
                </Card>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-sky-200 bg-sky-50/70 p-6 sm:p-8">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                {a.ctaTitle}
              </h3>
              <p className="text-slate-600">{a.ctaDesc}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/coloring" variant="primary">
                <Palette className="h-4 w-4" aria-hidden="true" />
                <span>{a.ctaBtn1}</span>
              </Button>
              <Button href="/categories" variant="sunny">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>{a.ctaBtn2}</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const safetyMeta = [
  { tone: "mint" as const, icon: EyeOff },
  { tone: "sky" as const, icon: Lock },
  { tone: "sunny" as const, icon: Smile },
  { tone: "coral" as const, icon: ShieldCheck },
];

export function ChildSafetyPageView() {
  const { t } = useLanguage();
  const s = t.pages.childSafety;

  return (
    <div>
      <PageBanner
        eyebrow={s.eyebrow}
        title={s.title}
        description={s.description}
        emoji="🛡️"
        tone="mint"
        breadcrumbs={[{ label: s.breadcrumb }]}
      />

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid gap-6 sm:grid-cols-2">
            {s.pillars.map((pillar, idx) => {
              const meta = safetyMeta[idx] ?? safetyMeta[0];
              const Icon = meta.icon;
              return (
                <Card key={pillar.title} tone={meta.tone}>
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Icon className="h-6 w-6 text-slate-800" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </Card>
              );
            })}
          </div>

          <div className="rounded-3xl border-2 border-emerald-200 bg-white p-6 sm:p-8 kiddo-shadow space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {s.checklistTitle}
            </h2>
            <ul className="space-y-3 text-slate-700">
              {s.checklist.map((tip) => (
                <li key={tip} className="flex items-start gap-3 font-semibold">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 flex flex-wrap gap-3">
              <Button href="/coloring" variant="mint">
                {s.cta1}
              </Button>
              <Button href="/contact" variant="outline">
                {s.cta2}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ContactPageView() {
  const { t } = useLanguage();
  const c = t.pages.contact;

  return (
    <div>
      <PageBanner
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        emoji="💌"
        tone="peach"
        breadcrumbs={[{ label: c.breadcrumb }]}
      />

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Card interactive={false} className="p-6 sm:p-8 border-2 border-amber-100">
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-2">
                  {c.formTitle}
                </h2>
                <p className="text-sm text-slate-600 mb-6">{c.formNote}</p>
                <ContactForm />
              </Card>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <Card tone="sky" interactive={false}>
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-6 w-6 text-sky-600 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {c.generalTitle}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">{c.generalDesc}</p>
                    <p className="mt-2 font-bold text-sky-700 break-all">
                      {siteConfig.contactEmail}
                    </p>
                  </div>
                </div>
              </Card>

              <Card tone="mint" interactive={false}>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-1 h-6 w-6 text-emerald-600 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {c.safetyTitle}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">{c.safetyDesc}</p>
                    <p className="mt-2 font-bold text-emerald-700 break-all">
                      {siteConfig.parentSafetyEmail}
                    </p>
                  </div>
                </div>
              </Card>

              <Card tone="sunny" interactive={false}>
                <div className="flex items-start gap-3">
                  <HeartHandshake className="mt-1 h-6 w-6 text-amber-600 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {c.communityTitle}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">{c.communityDesc}</p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{c.replyWindow}</span>
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function PrivacyPageView() {
  const { t } = useLanguage();
  const p = t.pages.privacy;

  return (
    <div>
      <PageBanner
        eyebrow={p.eyebrow}
        title={p.title}
        description={p.description}
        emoji="🔒"
        tone="mint"
        breadcrumbs={[{ label: p.breadcrumb }]}
      />

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border-2 border-emerald-100 bg-white p-6 sm:p-10 kiddo-shadow space-y-8 text-slate-700 leading-relaxed">
            <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-4 text-sm font-bold text-emerald-800">
              <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>{p.summary}</span>
            </div>

            {p.sections.map((sec) => (
              <div key={sec.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  {sec.heading}
                </h2>
                <p>{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function TermsPageView() {
  const { t } = useLanguage();
  const tm = t.pages.terms;

  return (
    <div>
      <PageBanner
        eyebrow={tm.eyebrow}
        title={tm.title}
        description={tm.description}
        emoji="📜"
        tone="sky"
        breadcrumbs={[{ label: tm.breadcrumb }]}
      />

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border-2 border-sky-100 bg-white p-6 sm:p-10 kiddo-shadow space-y-8 text-slate-700 leading-relaxed">
            {tm.sections.map((sec) => (
              <div key={sec.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  {sec.heading}
                </h2>
                <p>{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function NotFoundView() {
  const { t } = useLanguage();
  const nf = t.pages.notFound;

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-4 text-center space-y-6">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border-2 border-amber-200 bg-amber-50 text-5xl shadow-sm">
          🎨
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          {nf.title}
        </h1>
        <p className="text-base sm:text-lg text-slate-600">{nf.description}</p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Button href="/" variant="primary">
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>{nf.homeBtn}</span>
          </Button>
          <Button href="/coloring" variant="sunny">
            <Palette className="h-4 w-4" aria-hidden="true" />
            <span>{nf.studioBtn}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
