import type { Metadata } from "next";
import Link from "next/link";
import {
  CopilotAnswerMock,
  CopilotDemo,
  CopilotMark,
} from "@/components/sections/copilot";
import { Container, Icon, SectionHeading } from "@/components/ui";
import { copilotContent } from "@/content/copilot";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const { links, hero, facts, libraries, how, answer, features, teams, trust, faq, cta } =
  copilotContent;

const PAGE_PATH = "/it-solution/polaris-co-pilot";
const OG_IMAGE = "/images/it-solutions/polaris-co-pilot-og.png";

/**
 * Routed through pageMetadata so the complete openGraph block is emitted.
 * Declaring openGraph directly here previously overwrote the layout's whole
 * object and dropped og:site_name — Next merges metadata shallowly.
 */
export const metadata: Metadata = pageMetadata({
  path: PAGE_PATH,
  title: "Polaris Co-Pilot — The only Co-Pilot you’ll ever need",
  description:
    "Polaris Co-Pilot answers aviation regulatory questions from DGCA, ICAO, FAA, EASA and AAI publications, citing the document and page behind every point.",
  image: {
    url: OG_IMAGE,
    width: 1200,
    height: 630,
    alt: "Polaris Co-Pilot — The only Co-Pilot you’ll ever need.",
  },
});

/** SoftwareApplication + BreadcrumbList, as specified in the handoff. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Polaris Co-Pilot",
      slogan: "The only Co-Pilot you’ll ever need.",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: `${siteConfig.url}${PAGE_PATH}`,
      description:
        "A research assistant for aviation regulation that answers from DGCA, ICAO, FAA, EASA and AAI publications and cites the document and page behind every point.",
      publisher: {
        "@type": "Organization",
        name: "Polaris Aviation Private Limited",
        url: siteConfig.url,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "IT Solutions",
          item: `${siteConfig.url}${links.allSolutions}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Polaris Co-Pilot",
          item: `${siteConfig.url}${PAGE_PATH}`,
        },
      ],
    },
  ],
};

/** Shared with the hero and the CTA band. */
const primaryButton =
  "group/btn inline-flex h-13 items-center justify-center gap-2 rounded-lg bg-(--accent) px-7 text-base font-medium text-white shadow-card transition-[background-color,box-shadow,transform] duration-200 hover:bg-brand-700 hover:shadow-float focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) active:scale-[0.98] motion-reduce:transition-none";

export default function PolarisCoPilotPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // The object is ours, not user input, so there is nothing to escape.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ============================ 1. HERO ============================ */}
      <section
        aria-labelledby="copilot-title"
        className="relative overflow-hidden bg-linear-to-br from-(--hero-from) to-(--hero-to)"
      >
        <span
          aria-hidden="true"
          className="dot-grid pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] opacity-80 [mask-image:radial-gradient(70%_70%_at_60%_45%,#000,transparent)] lg:block"
        />

        <Container className="relative pt-6 pb-14 sm:pb-16 lg:pt-8 lg:pb-24">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-(--text)">
              <li>
                <Link href={links.allSolutions} className="transition-colors hover:text-(--accent)">
                  IT Solutions
                </Link>
              </li>
              <li aria-hidden="true">
                <Icon name="chevron-right" size={14} />
              </li>
              <li aria-current="page" className="font-medium text-(--heading)">
                Polaris Co-Pilot
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:mt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-(--border) bg-(--card) py-1.5 pr-4 pl-1.5 shadow-card">
                <span className="grid size-8 place-items-center rounded-full bg-[#081228]">
                  <CopilotMark className="w-[22px] text-[#5b9fe6]" />
                </span>
                <span className="font-display text-sm font-semibold whitespace-nowrap text-(--heading)">
                  {hero.name}
                </span>
                <span aria-hidden="true" className="hidden h-4 w-px bg-(--border) sm:block" />
                <span className="hidden text-xs font-semibold tracking-[0.12em] whitespace-nowrap text-(--accent) uppercase sm:inline">
                  {hero.eyebrow}
                </span>
              </div>

              <h1
                id="copilot-title"
                className="mt-6 text-[clamp(2.25rem,4.6vw,3.375rem)] leading-[1.06] font-bold"
              >
                {hero.title.before}
                <span className="whitespace-nowrap text-(--accent)">{hero.title.accent}</span>
                {hero.title.after}
              </h1>

              <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-(--text)">{hero.intro}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={links.demo} data-analytics="copilot_request_demo_hero" className={primaryButton}>
                  <span className="font-display">{hero.demoLabel}</span>
                  <Icon
                    name="arrow-right"
                    size={18}
                    className="transition-transform duration-200 group-hover/btn:translate-x-0.5 motion-reduce:transition-none"
                  />
                </Link>
                <a
                  href={links.signIn}
                  data-analytics="copilot_sign_in_hero"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-lg border border-(--border) bg-(--card) px-7 text-base font-medium text-(--heading) transition-colors duration-200 hover:border-(--accent)/40 hover:text-(--accent) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                >
                  <span className="font-display">{hero.signInLabel}</span>
                  <Icon name="arrow-up-right" size={18} />
                </a>
              </div>
              <p className="mt-4 text-sm text-(--text)">{hero.access}</p>

              <div className="mt-8 border-t border-(--border) pt-6">
                <p className="text-xs font-semibold tracking-[0.12em] text-(--text) uppercase">
                  {hero.chipsLabel}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Authority libraries">
                  {hero.chips.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-(--border) bg-(--card) px-3.5 py-1 font-display text-sm font-semibold text-(--heading)"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative lg:pl-2">
              <CopilotDemo />

              {/* Floating proof points; hidden on small screens where they would
                  overlap the mock. */}
              {hero.proof.map((item, i) => (
                <div
                  key={item.icon}
                  aria-hidden="true"
                  className={
                    i === 0
                      ? "absolute -top-5 -left-4 hidden items-center gap-2.5 rounded-xl border border-(--border) bg-(--card) py-2.5 pr-4 pl-2.5 shadow-float sm:flex xl:-left-8"
                      : "absolute -right-3 -bottom-10 hidden items-center gap-2.5 rounded-xl border border-(--border) bg-(--card) py-2.5 pr-4 pl-2.5 shadow-float sm:flex xl:-right-6"
                  }
                >
                  <span className="grid size-8 place-items-center rounded-lg bg-(--tint) text-(--accent)">
                    <Icon name={item.icon} size={16} />
                  </span>
                  <span className="font-display text-sm leading-tight font-semibold text-(--heading)">
                    {item.lines[0]}
                    <br />
                    {item.lines[1]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ======================= 2. KEY FACTS STRIP ======================= */}
      <section aria-label="Co-Pilot at a glance" className="border-y border-(--border) bg-(--card)">
        <Container as="ul" className="grid grid-cols-1 !px-5 sm:grid-cols-2 sm:!px-8 lg:grid-cols-4 2xl:!px-10">
          {facts.map((fact) => (
            <li
              key={fact.title}
              className="flex gap-4 border-(--border) py-6 max-sm:not-first:border-t sm:max-lg:nth-[n+3]:border-t lg:px-6 lg:py-8 lg:first:pl-0 lg:last:pr-0 lg:not-first:border-l"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-(--tint) text-(--accent)">
                <Icon name={fact.icon} size={20} />
              </span>
              <div>
                <p className="font-display text-base font-semibold text-(--heading)">{fact.title}</p>
                <p className="mt-1 text-sm leading-relaxed">{fact.body}</p>
              </div>
            </li>
          ))}
        </Container>
      </section>

      {/* ========================= 3. LIBRARIES ========================= */}
      <Container as="section" id="libraries" aria-labelledby="libraries-title" className="py-16 lg:py-20">
        <SectionHeading titleId="libraries-title" title={libraries.title} flanked uppercase />
        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed">
          {libraries.subtitle}
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {libraries.items.map((item) => (
            <article
              key={item.code}
              className="lift flex h-full flex-col gap-4 rounded-card border border-(--border) bg-(--card) p-6 shadow-card"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-12 min-w-12 items-center justify-center rounded-full bg-(--tint) px-3.5 font-display text-sm font-bold tracking-wide text-(--accent)">
                  {item.code}
                </span>
                <span className="rounded-full border border-(--border) bg-(--page-alt) px-2.5 py-1 text-xs font-medium text-(--text)">
                  {item.region}
                </span>
              </div>
              <h3 className="text-lg leading-snug font-semibold">{item.title}</h3>
              <p className="text-base leading-relaxed">{item.body}</p>
              <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1.5 border-t border-(--border) pt-4 text-sm text-(--text)">
                {item.notes.map((note) => (
                  <li key={note.label} className="inline-flex items-center gap-1.5">
                    <Icon name={note.icon} size={14} className="text-(--accent)" />
                    {note.label}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <article className="flex h-full flex-col gap-4 rounded-card bg-(--band) p-6">
            <span className="inline-flex size-12 items-center justify-center rounded-full border border-(--accent)/25 bg-(--card) text-(--accent)">
              <Icon name={libraries.sync.icon} size={22} />
            </span>
            <h3 className="text-lg leading-snug font-semibold">{libraries.sync.title}</h3>
            <p className="text-base leading-relaxed">{libraries.sync.body}</p>
            <a
              href="#how"
              className="mt-auto inline-flex items-center gap-1.5 font-display text-sm font-semibold text-(--accent) hover:underline"
            >
              {libraries.sync.linkLabel}
              <Icon name="arrow-down" size={16} />
            </a>
          </article>
        </div>
      </Container>

      {/* ======================== 4. HOW IT WORKS ======================== */}
      <section id="how" aria-labelledby="how-title" className="border-y border-(--border) bg-(--page-alt)">
        <Container className="py-16 lg:py-20">
          <SectionHeading titleId="how-title" title={how.title} flanked uppercase />
          <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed">
            {how.subtitle}
          </p>

          <ol className="relative mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <span
              aria-hidden="true"
              className="absolute top-6 right-[12%] left-[12%] hidden border-t border-dashed border-(--accent)/35 lg:block"
            />
            {how.steps.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="relative grid size-12 place-items-center rounded-full border border-(--accent)/25 bg-(--card) text-(--accent) shadow-card">
                  <Icon name={step.icon} size={22} />
                </span>
                <p className="mt-5 text-xs font-semibold tracking-[0.12em] text-(--accent) uppercase">
                  Step {i + 1}
                </p>
                <h3 className="mt-1.5 text-lg leading-snug font-semibold">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ==================== 5. ANATOMY OF AN ANSWER ==================== */}
      <Container as="section" id="answer" aria-labelledby="answer-title" className="py-16 lg:py-24">
        <SectionHeading titleId="answer-title" title={answer.title} flanked uppercase />
        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed">
          {answer.subtitle}
        </p>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
          <CopilotAnswerMock />

          <ol className="grid gap-7">
            {answer.callouts.map((callout, i) => (
              <li key={callout.title} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-(--accent) font-display text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg leading-snug font-semibold">{callout.title}</h3>
                  <p className="mt-1.5 text-base leading-relaxed">{callout.body}</p>
                  {callout.labels ? (
                    <ul className="mt-3 flex flex-wrap gap-2" aria-label="Example labels">
                      {callout.labels.map((label) => (
                        <li
                          key={label}
                          className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-300"
                        >
                          {label}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>

      {/* ========================== 6. FEATURES ========================== */}
      <section
        id="features"
        aria-labelledby="features-title"
        className="border-t border-(--border) bg-(--page-alt)"
      >
        <Container className="py-16 lg:py-20">
          <SectionHeading titleId="features-title" title={features.title} flanked uppercase />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {features.items.map((item) => (
              <article
                key={item.title}
                className="lift flex h-full flex-col gap-4 rounded-card border border-(--border) bg-(--card) p-6 shadow-card"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-(--tint) text-(--accent)">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3 className="text-lg leading-snug font-semibold">{item.title}</h3>
                <p className="text-base leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ========================= 7. WHO IT'S FOR ========================= */}
      <Container as="section" id="teams" aria-labelledby="teams-title" className="py-16 lg:py-20">
        <SectionHeading titleId="teams-title" title={teams.title} flanked uppercase />
        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed">
          {teams.subtitle}
        </p>

        {/* gap-px over a --border background draws the hairline grid. */}
        <ul className="mt-10 grid gap-px overflow-hidden rounded-card border border-(--border) bg-(--border) sm:grid-cols-2 lg:grid-cols-3">
          {teams.items.map((item) => (
            <li key={item.title} className="flex gap-4 bg-(--card) p-6">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-(--tint) text-(--accent)">
                <Icon name={item.icon} size={20} />
              </span>
              <div>
                <h3 className="text-base font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>

      {/* ============================ 8. TRUST ============================ */}
      <section id="trust" aria-labelledby="trust-title" className="border-y border-(--border) bg-(--page-alt)">
        <Container className="py-16 lg:py-20">
          <SectionHeading titleId="trust-title" title={trust.title} flanked uppercase />

          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {trust.items.map((item) => (
              <div key={item.title}>
                <span className="grid size-12 place-items-center rounded-full border border-(--accent)/25 bg-(--card) text-(--accent)">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3 className="mt-5 text-lg leading-snug font-semibold">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex gap-3 rounded-card border border-(--border) bg-(--card) p-5 text-sm leading-relaxed sm:p-6">
            <Icon name="info" size={18} className="mt-0.5 shrink-0 text-(--accent)" />
            <p>
              <strong className="font-semibold text-(--heading)">{trust.disclaimer.lead}</strong>
              {trust.disclaimer.body}
            </p>
          </div>
        </Container>
      </section>

      {/* ============================= 9. FAQ ============================= */}
      <Container as="section" id="faq" aria-labelledby="faq-title" className="py-16 lg:py-20">
        <SectionHeading titleId="faq-title" title={faq.title} flanked uppercase />

        {/* Native <details>, so it works without JavaScript. */}
        <div className="mx-auto mt-10 grid max-w-3xl gap-3">
          {faq.items.map((item, i) => (
            <details
              key={item.question}
              open={i === 0}
              className="group/faq rounded-card border border-(--border) bg-(--card) shadow-card open:border-(--accent)/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-base font-semibold text-(--heading) sm:px-6 [&::-webkit-details-marker]:hidden">
                {item.question}
                <Icon
                  name="plus"
                  size={20}
                  className="shrink-0 text-(--accent) transition-transform group-open/faq:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <p className="px-5 pb-5 text-base leading-relaxed sm:px-6">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>

      {/* ========================== 10. CTA BAND ========================== */}
      <Container as="section" className="pb-8">
        <div className="flex flex-col gap-6 rounded-card bg-(--band) p-5 sm:p-7 lg:flex-row lg:items-center">
          <span className="grid size-16 shrink-0 place-items-center rounded-full border border-(--accent)/25 bg-(--card)">
            <CopilotMark className="w-[38px] text-(--accent)" haloColor="rgba(33,68,120,.52)" />
          </span>
          <div className="flex-1">
            <h2 className="text-lg font-bold">{cta.title}</h2>
            <p className="mt-2 max-w-xl text-base leading-relaxed">{cta.body}</p>
          </div>
          <div className="flex w-full flex-col gap-3 lg:w-72">
            <Link
              href={links.demo}
              data-analytics="copilot_request_demo_band"
              className={`${primaryButton} w-full !justify-between`}
            >
              <span className="font-display">{cta.demoLabel}</span>
              <Icon
                name="arrow-right"
                size={18}
                className="transition-transform duration-200 group-hover/btn:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
            <a
              href={links.signIn}
              data-analytics="copilot_sign_in_band"
              className="text-center font-display text-sm font-medium text-(--heading) hover:text-(--accent)"
            >
              {cta.signInPrefix}
              <span className="text-(--accent)">{cta.signInLabel}</span>
            </a>
          </div>
        </div>

        <p className="mt-8 text-center">
          <Link
            href={links.allSolutions}
            className="inline-flex items-center gap-1.5 font-display text-sm font-medium text-(--text) hover:text-(--accent)"
          >
            <Icon name="arrow-left" size={16} />
            {cta.backLabel}
          </Link>
        </p>
      </Container>
    </>
  );
}
