import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { siteConfig } from "@/lib/site-config";
import {
  teachupAbout,
  teachupAudience,
  teachupCta,
  teachupCurriculum,
  teachupHero,
  teachupIncludes,
  teachupLearn,
  teachupMeta,
  teachupRequirements,
} from "@/lib/teachup-content";

const pageUrl = `${siteConfig.siteUrl}/teachup`;

export const metadata: Metadata = {
  title: teachupMeta.title,
  description: teachupMeta.description,
  keywords: [
    "online teaching course Malayalam",
    "AI for teachers",
    "ChatGPT for teachers",
    "Canva for teachers",
    "teacher training Kerala",
    "B.Ed",
    "TTC",
    "TeachUp",
    "Skillvard",
  ],
  openGraph: {
    title: teachupMeta.title,
    description: teachupMeta.description,
    url: pageUrl,
    locale: "en_IN",
    type: "website",
    images: [
      { url: "/images/teachup-cover.jpg", width: 1280, height: 720, alt: teachupHero.imageAlt },
      { url: "/images/teachup-cover-square.jpg", width: 1080, height: 1080, alt: teachupHero.imageAlt },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: teachupMeta.title,
    description: teachupMeta.description,
    images: ["/images/teachup-cover.jpg"],
  },
  alternates: {
    canonical: pageUrl,
  },
};

const courseJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: teachupMeta.title,
  description: teachupMeta.description,
  url: pageUrl,
  image: `${siteConfig.siteUrl}/images/teachup-cover.jpg`,
  inLanguage: "ml",
  educationalLevel: "Beginner",
  provider: { "@id": `${siteConfig.siteUrl}/#organization` },
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "online",
    courseWorkload: "PT14H",
  },
};

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-lime-dark)]"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.5 7.57a1 1 0 0 1-1.42 0l-3.5-3.53a1 1 0 1 1 1.42-1.408l2.79 2.814 6.79-6.854a1 1 0 0 1 1.414-.006Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`font-display text-[10px] font-bold uppercase tracking-[0.18em] sm:text-xs sm:tracking-[0.2em] ${
        dark ? "text-[var(--brand-lime)]" : "text-[var(--brand-black)]/40"
      }`}
    >
      {children}
    </p>
  );
}

export default function TeachUpPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <SiteHeader variant="hub" />
      <main id="main-content">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[var(--brand-cream)] pb-16 pt-10 sm:pb-24 sm:pt-16">
          <div className="brand-grid pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <Eyebrow>{teachupHero.eyebrowEn}</Eyebrow>
              <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
                {teachupHero.titleEn} —{" "}
                <span
                  lang="ml"
                  className="mt-2 inline-block rounded-xl bg-[var(--brand-lime)] px-3 py-1 font-[family-name:var(--font-malayalam)]"
                >
                  {teachupHero.titleMl}
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--brand-black)]/70 sm:text-lg">
                {teachupHero.subtitleEn}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Course facts">
                {teachupHero.badges.map((badge) => (
                  <li
                    key={badge}
                    className="rounded-full border border-[var(--brand-black)]/10 bg-white px-3.5 py-1.5 text-xs font-bold text-[var(--brand-black)]/80 sm:text-sm"
                  >
                    {badge}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton
                  location="teachup-hero"
                  variant="primary"
                  message={siteConfig.teachupWhatsappMessage}
                >
                  {teachupHero.ctaWhatsapp}
                </WhatsAppButton>
                <Link
                  href="#curriculum"
                  className="interactive-lift inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--brand-black)]/20 bg-white/70 px-6 py-3 text-sm font-bold text-[var(--brand-black)] transition duration-200 hover:border-[var(--brand-black)] hover:bg-[var(--brand-black)] hover:text-white"
                >
                  {teachupHero.ctaCurriculum}
                </Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2rem] shadow-[0_28px_70px_rgb(16_19_13/0.16)] ring-1 ring-black/5">
              <Image
                src="/images/teachup-cover.jpg"
                alt={teachupHero.imageAlt}
                width={1280}
                height={720}
                className="h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 55vw"
                priority
              />
            </div>
          </div>
        </section>

        {/* About + includes */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_0.9fr]">
            <div>
              <Eyebrow>{teachupAbout.eyebrowEn}</Eyebrow>
              <p
                lang="ml"
                className="mt-3 font-[family-name:var(--font-malayalam)] text-2xl font-bold sm:text-3xl"
              >
                {teachupAbout.leadMl}
              </p>
              <div className="mt-5 space-y-4 text-base leading-8 text-[var(--brand-black)]/75 sm:text-lg">
                {teachupAbout.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>
            <aside className="h-fit rounded-[1.5rem] bg-[var(--brand-mist)] p-6 sm:p-8">
              <h2 className="text-lg font-bold">{teachupIncludes.titleEn}</h2>
              <ul className="mt-4 space-y-3">
                {teachupIncludes.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-[var(--brand-black)]/80 sm:text-base">
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <h2 className="mt-8 text-lg font-bold">{teachupRequirements.titleEn}</h2>
              <ul className="mt-4 space-y-3">
                {teachupRequirements.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-[var(--brand-black)]/80 sm:text-base">
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        {/* What you'll learn */}
        <section className="bg-[var(--brand-cream)] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Eyebrow>{teachupLearn.eyebrowEn}</Eyebrow>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">
              {teachupLearn.titleEn}
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {teachupLearn.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-[1.25rem] bg-white p-5 text-sm leading-6 text-[var(--brand-black)]/80 shadow-[0_10px_30px_rgb(16_19_13/0.05)] ring-1 ring-black/5 sm:text-base"
                >
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Curriculum */}
        <section
          id="curriculum"
          className="brand-noise scroll-mt-20 bg-[var(--brand-black)] py-16 text-white sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Eyebrow dark>{teachupCurriculum.eyebrowEn}</Eyebrow>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">
              {teachupCurriculum.titleEn}
            </h2>
            <p className="mt-2 max-w-2xl text-base text-white/60 sm:text-lg">
              {teachupCurriculum.subtitleEn}
            </p>
            <ol className="mt-10 grid gap-4 md:grid-cols-2">
              {teachupCurriculum.sections.map((section, index) => (
                <li
                  key={section.titleEn}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-6"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-sm font-bold text-[var(--brand-lime)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg font-bold">{section.titleEn}</h3>
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {section.modules.map((module) => (
                      <li
                        key={module}
                        className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80 sm:text-sm"
                      >
                        {module}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Who it's for */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Eyebrow>{teachupAudience.eyebrowEn}</Eyebrow>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">
              {teachupAudience.titleEn}
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {teachupAudience.items.map((item, index) => (
                <li
                  key={item}
                  className="rounded-[1.25rem] bg-[var(--brand-mist)] p-6"
                >
                  <span className="font-display text-sm font-bold text-[var(--brand-black)]/35">
                    0{index + 1}
                  </span>
                  <p className="mt-3 text-base font-semibold leading-7">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="border-y border-black/10 bg-[var(--brand-lime)]">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-7 px-4 py-14 text-center sm:px-6 sm:py-16 md:flex-row md:text-left">
            <div className="flex-1">
              <h2 className="text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">
                {teachupCta.titleEn}
              </h2>
              <p className="mt-2 text-base text-[var(--brand-black)]/78 sm:text-lg">
                {teachupCta.bodyEn}
              </p>
            </div>
            <WhatsAppButton
              location="teachup-cta-strip"
              variant="outline"
              message={siteConfig.teachupWhatsappMessage}
            >
              {teachupCta.ctaWhatsapp}
            </WhatsAppButton>
          </div>
        </section>
      </main>
      <SiteFooter variant="hub" />
      <WhatsAppFab />
    </>
  );
}
