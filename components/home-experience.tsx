'use client';

import Link from 'next/link';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { CreativeTimelineStage } from '@/components/creative-timeline-stage';
import { Accordion } from '@/components/custom/blocks/Accordion';
import { AnimatedNumber } from '@/components/custom/blocks/AnimatedNumberBlock';
import AvaraButton from '@/components/custom/blocks/Button';
import { InputBlock } from '@/components/custom/blocks/InputBlock';
import { InteractiveStoryStage } from '@/components/interactive-story-stage';
import {
  ArchitecturalRule,
  EDITORIAL_EASE,
  EditorialReveal,
  StoryCompass,
} from '@/components/motion-primitives';
import { SafeImage } from '@/components/safe-image';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import {
  computeGroupMetrics,
  filterSubsidiariesBySector,
  getAvailableSectors,
  validateInquiry,
} from '@/lib/cms-logic';
import type { CmsData, ContactInquiry, SubsidiarySector } from '@/lib/cms-types';

interface HomeExperienceProps {
  initialData: CmsData;
}

export function HomeExperience({ initialData }: HomeExperienceProps) {
  const [data] = useState<CmsData>(initialData);
  const [selectedSector, setSelectedSector] = useState<SubsidiarySector | 'All'>('All');
  const heroRef = useRef<HTMLElement | null>(null);

  // Scroll-driven cinematic parallax for the full-bleed architectural hero
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(heroScrollProgress, [0, 1], ['0%', '14%']);
  const heroImageScale = useTransform(heroScrollProgress, [0, 1], [1.02, 1.09]);
  const heroContentY = useTransform(heroScrollProgress, [0, 1], ['0%', '-8%']);
  const heroContentOpacity = useTransform(heroScrollProgress, [0, 0.85], [1, 0.35]);

  // Inquiry form state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryOrg, setInquiryOrg] = useState('');
  const [inquiryTopic, setInquiryTopic] =
    useState<ContactInquiry['topic']>('Institutional Partnership');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquiryErrors, setInquiryErrors] = useState<Record<string, string>>({});
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState<string | null>(null);
  const [inquiryServerError, setInquiryServerError] = useState<string | null>(null);

  const metrics = useMemo(() => computeGroupMetrics(data), [data]);
  const sectors = useMemo(() => getAvailableSectors(data.subsidiaries), [data.subsidiaries]);
  const visibleSubsidiaries = useMemo(
    () => filterSubsidiariesBySector(data.subsidiaries, selectedSector),
    [data.subsidiaries, selectedSector]
  );

  const governanceAccordionItems = useMemo(
    () =>
      data.governanceFaq.map((item) => ({
        value: item.id,
        title: item.question,
        content: [item.answer],
      })),
    [data.governanceFaq]
  );

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setInquirySuccess(null);
    setInquiryServerError(null);

    const check = validateInquiry({
      name: inquiryName,
      email: inquiryEmail,
      organization: inquiryOrg,
      message: inquiryMessage,
    });

    if (!check.valid) {
      setInquiryErrors(check.errors);
      return;
    }

    setInquiryErrors({});
    setInquirySubmitting(true);

    try {
      const res = await fetch('/api/cms/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: inquiryName,
          email: inquiryEmail,
          organization: inquiryOrg,
          topic: inquiryTopic,
          message: inquiryMessage,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.errors) setInquiryErrors(json.errors);
        setInquiryServerError(json.error || 'Could not record inquiry.');
      } else {
        setInquirySuccess(
          'Your inquiry has been logged with our Zurich & Boston partnership desk and is visible in Content Studio.'
        );
        setInquiryName('');
        setInquiryEmail('');
        setInquiryOrg('');
        setInquiryMessage('');
      }
    } catch {
      setInquiryServerError('Network error while submitting your inquiry.');
    } finally {
      setInquirySubmitting(false);
    }
  }

  const showAsymmetricFeature = selectedSector === 'All' && visibleSubsidiaries.length >= 2;
  const flagshipSub = showAsymmetricFeature ? visibleSubsidiaries[0] : null;
  const gallerySubs = showAsymmetricFeature ? visibleSubsidiaries.slice(1) : visibleSubsidiaries;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader brandName={data.company.name} mode="public" variant="dark" />
      <StoryCompass />

      <main className="flex-1 overflow-x-clip">
        {/* 1. CINEMATIC FULL-BLEED ARCHITECTURAL HERO WITH SCROLL-DRIVEN PARALLAX */}
        <section
          id="hero"
          ref={heroRef}
          className="relative overflow-hidden bg-[#0E1012] text-[#F5F2EC]"
        >
          {/* Full-Bleed Architectural Photograph Backdrop with Depth Parallax */}
          <motion.div
            style={{ y: heroImageY, scale: heroImageScale }}
            className="absolute inset-0 will-change-transform"
          >
            <SafeImage
              src={data.company.heroImage}
              alt={`${data.company.name} headquarters`}
              priority
              sizes="100vw"
              fallbackLabel={data.company.name}
              className="object-center"
            />
          </motion.div>

          {/* Measured multi-stop architectural scrim guaranteeing WCAG AA+ contrast */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E1012]/94 via-[#0E1012]/76 to-[#0E1012]/38" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1012] via-transparent to-[#0E1012]/40" />

          <div className="relative mx-auto max-w-[1320px] px-6 pt-20 pb-14 lg:px-12 lg:pt-28 lg:pb-16">
            <motion.div
              style={{ y: heroContentY, opacity: heroContentOpacity }}
              className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end will-change-transform"
            >
              <div className="lg:col-span-8 space-y-7">
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                  className="flex items-center gap-3 text-xs font-medium tracking-[0.08em] text-[#D8B48A]"
                >
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                    className="h-px w-8 origin-left bg-[#C69763]"
                    aria-hidden="true"
                  />
                  <span>{data.company.eyebrow}</span>
                </motion.div>

                <div className="overflow-hidden">
                  <motion.h1
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.72, delay: 0.08, ease: EDITORIAL_EASE }}
                    className="font-serif text-[clamp(2.6rem,5.2vw,4.75rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#FAF8F4] text-balance"
                  >
                    {data.company.heroHeadline}
                  </motion.h1>
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.18, ease: EDITORIAL_EASE }}
                  className="max-w-2xl text-base leading-relaxed text-[#D4CEC3] lg:text-[18px] lg:leading-8"
                >
                  {data.company.heroSubheadline}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.28, ease: EDITORIAL_EASE }}
                  className="flex flex-wrap items-center gap-6 pt-2"
                >
                  <AvaraButton
                    variant="default"
                    color="#C69763"
                    size="lg"
                    className="rounded-[4px] px-7 text-sm font-semibold text-[#0E1012] whitespace-nowrap shrink-0 hover:brightness-105"
                    onClick={() => {
                      document
                        .getElementById('subsidiaries')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <span className="inline-flex items-center gap-2.5 text-[#0E1012]">
                      <span>{data.company.heroCtaLabel}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </AvaraButton>

                  <a
                    href="#story"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-[#F5F2EC] whitespace-nowrap shrink-0 transition-colors hover:text-[#E4C29B] underline-offset-8 hover:underline decoration-[#C69763]"
                  >
                    <span>Begin Interactive Monograph</span>
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.3, ease: EDITORIAL_EASE }}
                className="hidden lg:flex lg:col-span-4 lg:flex-col lg:items-end lg:gap-6"
              >
                <div className="max-w-[260px] border-t border-white/25 pt-4 text-right">
                  <p className="font-serif text-sm italic leading-relaxed text-[#E5E0D6]">
                    “Compounding industrial institutions across three-decade horizons.”
                  </p>
                  <p className="mt-2 font-mono text-[11px] tracking-[0.06em] text-[#B8B1A6]">
                    {data.company.headquarters} · Est. {data.company.foundedYear}
                  </p>
                </div>

                <a
                  href="#story"
                  className="group inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.06em] text-[#C8C2B8] transition-colors hover:text-[#E4C29B]"
                >
                  <span>Scroll to explore</span>
                  <motion.span
                    animate={{ y: [0, 4, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <ArrowDown className="size-3.5 text-[#C69763]" aria-hidden="true" />
                  </motion.span>
                </a>
              </motion.div>
            </motion.div>

            {/* 4-Column Architectural Ledger Strip (Avara UI AnimatedNumber) */}
            <motion.div
              data-testid="group-metrics-strip"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: EDITORIAL_EASE }}
              className="mt-20 grid grid-cols-2 border-t border-white/15 pt-10 lg:grid-cols-4"
            >
              <div className="pr-6 pb-6 lg:pb-0 lg:border-r lg:border-white/12">
                <div className="font-mono text-3xl font-normal tracking-tight text-[#FAF8F4] lg:text-[40px]">
                  <AnimatedNumber
                    value={metrics.assetsUnderManagementValue}
                    format={(v) => `$${v.toFixed(1)}B`}
                    duration={0.9}
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#B8B1A6]">
                  Permanent assets under management
                </p>
              </div>

              <div className="pl-4 pb-6 lg:px-8 lg:pb-0 lg:border-r lg:border-white/12">
                <div className="font-mono text-3xl font-normal tracking-tight text-[#FAF8F4] lg:text-[40px]">
                  <AnimatedNumber
                    value={metrics.yearsOperating}
                    format={(v) => `${Math.round(v)} yrs`}
                    duration={0.9}
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#B8B1A6]">
                  Continuous industrial ownership since {data.company.foundedYear}
                </p>
              </div>

              <div className="pr-6 pt-6 border-t border-white/12 lg:border-t-0 lg:pt-0 lg:px-8 lg:border-r lg:border-white/12">
                <div className="font-mono text-3xl font-normal tracking-tight text-[#FAF8F4] lg:text-[40px]">
                  <AnimatedNumber
                    value={metrics.subsidiaryCount}
                    format={(v) => String(Math.round(v))}
                    duration={0.7}
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#B8B1A6]">
                  Autonomous operating subsidiaries
                </p>
              </div>

              <div className="pl-4 pt-6 border-t border-white/12 lg:border-t-0 lg:pt-0 lg:pl-8">
                <div className="font-mono text-3xl font-normal tracking-tight text-[#FAF8F4] lg:text-[40px]">
                  <AnimatedNumber
                    value={metrics.totalEmployees}
                    format={(v) => Math.round(v).toLocaleString()}
                    duration={1.0}
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#B8B1A6]">
                  Engineers & specialists across {metrics.countriesServed} countries
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. INTERACTIVE STORYTELLING MONOGRAPH STAGE */}
        <section id="story" className="scroll-mt-16 border-b border-border bg-[#F5F2EC]">
          <div className="mx-auto max-w-[1320px] px-6 py-24 lg:px-12 lg:py-28">
            <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-medium tracking-[0.08em] text-[#9A6B3F]">
                  Interactive Monograph · Guided Narrative Exhibition
                </p>
                <EditorialReveal>
                  <h2 className="font-serif text-3xl font-normal leading-tight tracking-[-0.015em] text-foreground lg:text-[44px] text-balance">
                    How permanent capital compounds across physical industries.
                  </h2>
                </EditorialReveal>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EDITORIAL_EASE }}
                className="lg:col-span-5 text-sm leading-7 text-muted-foreground lg:pl-8"
              >
                Step through each operating principle manually or launch the Guided Story Tour to examine our governance model, capital discipline, and cross-subsidiary exchange.
              </motion.p>
            </div>

            <ArchitecturalRule className="mb-12" />

            <InteractiveStoryStage
              chapters={data.storyChapters}
              subsidiaries={data.subsidiaries}
            />

            {/* Museum Editorial Pull Quote */}
            <motion.blockquote
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className="mt-24 border-y border-border py-14 text-center"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
                className="mx-auto mb-6 h-px w-14 bg-[#9A6B3F]"
                aria-hidden="true"
              />
              <p className="mx-auto max-w-4xl font-serif text-2xl italic leading-relaxed text-foreground lg:text-[34px] lg:leading-[1.35]">
                “{data.company.thesisQuote}”
              </p>
              <footer className="mt-6 text-xs tracking-[0.04em] text-muted-foreground">
                <span className="font-semibold text-foreground">{data.company.thesisAuthor}</span>
                <span className="mx-2.5 text-[#9A6B3F]" aria-hidden="true">
                  ·
                </span>
                <span>{data.company.thesisRole}</span>
              </footer>
            </motion.blockquote>
          </div>
        </section>

        {/* 3. CREATIVE INTERACTIVE TIMELINE EXHIBITION */}
        <section
          id="timeline"
          className="scroll-mt-16 border-b border-white/10 bg-[#0E1012] text-[#F5F2EC]"
        >
          <div className="mx-auto max-w-[1320px] px-6 py-24 lg:px-12 lg:py-28">
            <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-medium tracking-[0.08em] text-[#C69763]">
                  Historical Chronicle · {data.timeline.length} Recorded Milestones
                </p>
                <EditorialReveal>
                  <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-[#FAF8F4] lg:text-[44px] text-balance">
                    Nearly three decades of measured industrial expansion.
                  </h2>
                </EditorialReveal>
              </div>
              <p className="max-w-md text-sm leading-7 text-[#A8A298] lg:text-right">
                Filter by strategic era, scrub across the 1998–2026 chronicle rail, or launch guided playback along the wavy timeline ruler.
              </p>
            </div>

            <CreativeTimelineStage
              milestones={data.timeline}
              foundedYear={data.company.foundedYear}
            />
          </div>
        </section>

        {/* 4. ASYMMETRIC OPERATING SUBSIDIARIES GALLERY + COMPARISON LEDGER */}
        <section id="subsidiaries" className="scroll-mt-16 border-b border-border bg-[#F5F2EC]">
          <div className="mx-auto max-w-[1320px] px-6 py-24 lg:px-12 lg:py-28">
            <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-medium tracking-[0.08em] text-[#9A6B3F]">
                  Operating Portfolio · Combined Annual Revenue $
                  {(metrics.combinedRevenueMillions / 1000).toFixed(2)}B
                </p>
                <EditorialReveal>
                  <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-foreground lg:text-[44px] text-balance">
                    Independent companies leading critical physical sectors.
                  </h2>
                </EditorialReveal>
              </div>

              {/* Interactive Sector Filter Bar with Spring-Gliding Pill */}
              <div
                role="group"
                aria-label="Filter subsidiaries by sector"
                className="flex flex-wrap items-center gap-1 rounded-[4px] border border-border bg-[#EAE5DC]/75 p-1"
              >
                {sectors.map((sector) => {
                  const active = selectedSector === sector;
                  return (
                    <button
                      key={sector}
                      type="button"
                      onClick={() => setSelectedSector(sector)}
                      className={`relative cursor-pointer rounded-[3px] px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#9A6B3F] ${
                        active ? 'text-[#F5F2EC]' : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="sector-filter-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 rounded-[3px] bg-[#161513]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{sector}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {visibleSubsidiaries.length === 0 ? (
              <div className="rounded-lg border border-border bg-card p-12 text-center">
                <p className="font-serif text-lg text-foreground">
                  No subsidiaries match the selected sector.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedSector('All')}
                  className="mt-4 text-sm font-medium text-[#9A6B3F] underline underline-offset-4"
                >
                  Show all operating companies
                </button>
              </div>
            ) : (
              <div data-testid="subsidiaries-grid" className="space-y-10">
                <AnimatePresence mode="popLayout">
                  {/* Flagship Wide Editorial Feature Spread */}
                  {flagshipSub && (
                    <motion.article
                      key={`flagship-${flagshipSub.id}`}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="group grid grid-cols-1 overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-[#9A6B3F]/60 lg:grid-cols-12"
                    >
                      <Link
                        href={`/subsidiaries/${flagshipSub.slug}`}
                        className="relative block aspect-[16/10] w-full overflow-hidden bg-secondary lg:col-span-7 lg:aspect-auto lg:min-h-[420px]"
                      >
                        <SafeImage
                          src={flagshipSub.image}
                          alt={flagshipSub.name}
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          fallbackLabel={flagshipSub.name}
                          className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </Link>

                      <div className="flex flex-col justify-between p-8 lg:col-span-5 lg:p-10">
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                            <span className="font-medium text-[#9A6B3F]">{flagshipSub.sector}</span>
                            <span aria-hidden="true">·</span>
                            <span>{flagshipSub.headquarters}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              Joined {flagshipSub.acquiredYear}
                            </span>
                          </div>

                          <h3 className="font-serif text-3xl font-normal tracking-tight text-foreground">
                            <Link
                              href={`/subsidiaries/${flagshipSub.slug}`}
                              className="transition-colors group-hover:text-[#9A6B3F]"
                            >
                              {flagshipSub.name}
                            </Link>
                          </h3>

                          <p className="text-sm leading-7 text-muted-foreground">
                            {flagshipSub.summary}
                          </p>
                        </div>

                        <div className="mt-10 space-y-6 border-t border-border pt-6">
                          <div className="flex items-baseline justify-between gap-4">
                            <div>
                              <div className="font-mono text-2xl font-normal text-foreground tabular-nums">
                                {flagshipSub.headlineMetric}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {flagshipSub.headlineMetricLabel}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-mono text-sm text-foreground tabular-nums">
                                ${flagshipSub.annualRevenueMillions}M
                              </div>
                              <div className="text-xs text-muted-foreground">Audited revenue</div>
                            </div>
                          </div>

                          <Link
                            href={`/subsidiaries/${flagshipSub.slug}`}
                            aria-label={`View dedicated profile for ${flagshipSub.name}`}
                            className="inline-flex items-center gap-2 text-sm font-medium text-foreground whitespace-nowrap transition-colors group-hover:text-[#9A6B3F]"
                          >
                            <span>Explore Company Dossier</span>
                            <ArrowUpRight
                              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  )}

                  {/* Secondary Architectural Gallery Row */}
                  <motion.div
                    layout
                    key={`gallery-row-${selectedSector}`}
                    className={
                      gallerySubs.length === 3
                        ? 'grid grid-cols-1 gap-8 lg:grid-cols-3'
                        : 'grid grid-cols-1 gap-8 md:grid-cols-2'
                    }
                  >
                    {gallerySubs.map((sub, index) => (
                      <motion.article
                        key={sub.id}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.42, delay: index * 0.06, ease: EDITORIAL_EASE }}
                        className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-[#9A6B3F]/60"
                      >
                        <Link
                          href={`/subsidiaries/${sub.slug}`}
                          className="relative block aspect-[4/3] w-full overflow-hidden bg-secondary focus-visible:outline-2 focus-visible:outline-[#9A6B3F]"
                        >
                          <SafeImage
                            src={sub.image}
                            alt={sub.name}
                            sizes="(max-width: 768px) 100vw, 33vw"
                            fallbackLabel={sub.name}
                            className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                        </Link>

                        <div className="flex flex-1 flex-col justify-between p-6 lg:p-7">
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                              <span className="font-medium text-[#9A6B3F]">{sub.sector}</span>
                              <span aria-hidden="true">·</span>
                              <span>{sub.headquarters}</span>
                            </div>

                            <h3 className="font-serif text-2xl font-normal tracking-tight text-foreground">
                              <Link
                                href={`/subsidiaries/${sub.slug}`}
                                className="transition-colors group-hover:text-[#9A6B3F]"
                              >
                                {sub.name}
                              </Link>
                            </h3>

                            <p className="text-sm leading-relaxed text-muted-foreground">
                              {sub.summary}
                            </p>
                          </div>

                          <div className="mt-7 flex items-end justify-between gap-4 border-t border-border pt-5">
                            <div>
                              <div className="font-mono text-xl font-normal text-foreground tabular-nums">
                                {sub.headlineMetric}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {sub.headlineMetricLabel}
                              </div>
                            </div>

                            <Link
                              href={`/subsidiaries/${sub.slug}`}
                              aria-label={`View dedicated profile for ${sub.name}`}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground whitespace-nowrap shrink-0 transition-colors group-hover:text-[#9A6B3F]"
                            >
                              <span>Dossier</span>
                              <ArrowUpRight
                                className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            )}

            {/* Minimalist Architectural Portfolio Ledger Table */}
            <div className="mt-20 pt-12">
              <ArchitecturalRule className="mb-10" />
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-xl font-normal text-foreground">
                  Portfolio Operating Ledger
                </h3>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  FY 2025 Audited Figures
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border text-xs font-medium text-muted-foreground">
                      <th className="py-3 pr-6 font-medium">Operating Company</th>
                      <th className="py-3 pr-6 font-medium">Sector</th>
                      <th className="py-3 pr-6 font-medium">Headquarters</th>
                      <th className="py-3 pr-6 font-medium text-right">Workforce</th>
                      <th className="py-3 pr-6 font-medium text-right">Revenue</th>
                      <th className="py-3 text-right font-medium">Key Output</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/80">
                    {data.subsidiaries.map((sub) => (
                      <tr
                        key={sub.id}
                        className="group transition-colors hover:bg-[#EAE5DC]/50"
                      >
                        <td className="py-4 pr-6 font-serif text-base text-foreground">
                          <Link
                            href={`/subsidiaries/${sub.slug}`}
                            className="inline-flex items-center gap-1.5 transition-colors group-hover:text-[#9A6B3F]"
                          >
                            <span>{sub.name}</span>
                            <ArrowUpRight
                              className="size-3.5 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </td>
                        <td className="py-4 pr-6 text-xs font-medium text-[#9A6B3F]">
                          {sub.sector}
                        </td>
                        <td className="py-4 pr-6 text-xs text-muted-foreground">
                          {sub.headquarters}
                        </td>
                        <td className="py-4 pr-6 text-right font-mono text-xs text-foreground tabular-nums">
                          {sub.employees.toLocaleString()}
                        </td>
                        <td className="py-4 pr-6 text-right font-mono text-xs text-foreground tabular-nums">
                          ${sub.annualRevenueMillions}M
                        </td>
                        <td className="py-4 text-right font-mono text-xs text-foreground tabular-nums">
                          {sub.headlineMetric}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 2035 VISION MANDATE, GOVERNANCE & PARTNERSHIP DESK */}
        <section id="vision" className="scroll-mt-16 bg-[#FDFCFA]">
          <div className="mx-auto max-w-[1320px] px-6 py-24 lg:px-12 lg:py-28">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.08em] text-[#9A6B3F]">
                Strategic Mandate · 2026–2035
              </p>
              <EditorialReveal>
                <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-foreground lg:text-[44px] text-balance">
                  Long-horizon vision for resilient infrastructure.
                </h2>
              </EditorialReveal>
            </div>

            {/* Open Hairline-Divided Architectural Vision Columns with Staggered Reveal */}
            <div className="mt-14 grid grid-cols-1 border-y border-border md:grid-cols-2 lg:grid-cols-4">
              {data.visionPillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                  className={`flex flex-col justify-between py-8 lg:py-10 ${
                    idx > 0 ? 'border-t border-border md:border-t-0' : ''
                  } ${idx % 2 === 1 ? 'md:border-l md:border-border md:pl-8' : 'md:pr-8'} ${
                    idx >= 2 ? 'md:border-t md:border-border lg:border-t-0' : ''
                  } ${idx > 0 ? 'lg:border-l lg:border-border lg:px-8' : 'lg:pr-8'} ${
                    idx === 3 ? 'lg:pr-0' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between">
                      <span className="font-serif text-3xl font-normal text-[#9A6B3F]/80">
                        {pillar.index}
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {pillar.horizon}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-normal leading-snug text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-7 text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-border/70 pt-4">
                    <span className="font-mono text-sm font-medium text-foreground tabular-nums">
                      {pillar.targetMetric}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Governance Accordion + Partnership Desk Split */}
            <div className="mt-20 grid grid-cols-1 gap-16 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-medium tracking-[0.08em] text-[#9A6B3F]">
                    Governance & Ownership
                  </p>
                  <h3 className="font-serif text-2xl font-normal text-foreground lg:text-3xl">
                    Questions from founders and institutional partners.
                  </h3>
                </div>

                <Accordion
                  type="single"
                  collapsible
                  defaultValue={governanceAccordionItems[0]?.value}
                  variant="bracket"
                  accordionData={governanceAccordionItems}
                />
              </div>

              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-[6px] border border-[#2A2D32] bg-[#111315] text-[#F5F2EC] shadow-[0_24px_60px_-24px_rgba(14,16,18,0.45)]">
                  {/* Burnished Bronze Architectural Top Rule */}
                  <div
                    aria-hidden="true"
                    className="h-[2px] w-full bg-gradient-to-r from-[#C69763] via-[#C69763]/45 to-transparent"
                  />

                  <div className="p-7 sm:p-9 lg:p-10">
                    <div className="mb-8 space-y-2.5 border-b border-white/10 pb-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tracking-[0.08em] text-[#C69763] uppercase">
                        <span>Partnership Desk</span>
                        <span className="text-[#8D877E]">Zurich · Boston</span>
                      </div>
                      <h3 className="font-serif text-2xl font-normal tracking-[-0.01em] text-[#FAF8F4] lg:text-[30px] lg:leading-tight">
                        Initiate a conversation with {data.company.name}.
                      </h3>
                      <p className="text-sm leading-relaxed text-[#A8A298]">
                        Private institutional correspondence for founder transitions, long-term co-investment, or subsidiary commercial tenders.
                      </p>
                    </div>

                    {inquirySuccess && (
                      <div
                        role="status"
                        className="mb-6 flex items-start gap-3 rounded-[4px] border border-emerald-400/30 bg-emerald-950/60 p-4 text-sm text-emerald-100"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{inquirySuccess}</span>
                      </div>
                    )}

                    {inquiryServerError && (
                      <div
                        role="alert"
                        className="mb-6 rounded-[4px] border border-red-400/35 bg-red-950/50 p-3.5 text-sm text-red-200"
                      >
                        {inquiryServerError}
                      </div>
                    )}

                    <form onSubmit={handleInquirySubmit} noValidate className="space-y-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <InputBlock
                          label="Full Name"
                          type="text"
                          surface="dark"
                          color="#C69763"
                          placeholder="Dr. Clara Lindner"
                          value={inquiryName}
                          onChange={(e) => setInquiryName(e.target.value)}
                          error={inquiryErrors.name}
                          required
                        />
                        <InputBlock
                          label="Work Email"
                          type="email"
                          surface="dark"
                          color="#C69763"
                          placeholder="name@organization.com"
                          value={inquiryEmail}
                          onChange={(e) => setInquiryEmail(e.target.value)}
                          error={inquiryErrors.email}
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <InputBlock
                          label="Organization"
                          type="text"
                          surface="dark"
                          color="#C69763"
                          placeholder="Company or Institution"
                          value={inquiryOrg}
                          onChange={(e) => setInquiryOrg(e.target.value)}
                          error={inquiryErrors.organization}
                          required
                        />
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="inquiry-topic"
                            className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#B8B1A6]"
                          >
                            Inquiry Area
                          </label>
                          <div className="relative">
                            <select
                              id="inquiry-topic"
                              value={inquiryTopic}
                              onChange={(e) =>
                                setInquiryTopic(e.target.value as ContactInquiry['topic'])
                              }
                              className="flex h-11 w-full appearance-none rounded-[4px] border border-[#2E3238] bg-[#1A1D21] px-4 pr-10 text-sm text-[#F5F2EC] outline-none transition-all hover:border-[#4A4F57] focus:border-[#C69763] focus:ring-2 focus:ring-[#C69763]/20"
                            >
                              <option value="Institutional Partnership" className="bg-[#1A1D21] text-[#F5F2EC]">
                                Institutional Partnership
                              </option>
                              <option value="Subsidiary Inquiry" className="bg-[#1A1D21] text-[#F5F2EC]">
                                Subsidiary Inquiry
                              </option>
                              <option value="Media & Press" className="bg-[#1A1D21] text-[#F5F2EC]">
                                Media & Press
                              </option>
                              <option value="Careers & Leadership" className="bg-[#1A1D21] text-[#F5F2EC]">
                                Careers & Leadership
                              </option>
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#C69763]"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="inquiry-message"
                          className={`text-[11px] font-medium uppercase tracking-[0.08em] ${
                            inquiryErrors.message ? 'text-red-400' : 'text-[#B8B1A6]'
                          }`}
                        >
                          Brief Overview
                        </label>
                        <textarea
                          id="inquiry-message"
                          rows={4}
                          value={inquiryMessage}
                          onChange={(e) => setInquiryMessage(e.target.value)}
                          placeholder="Share context on your organization, timeline, or subsidiary interest..."
                          className={`w-full resize-none rounded-[4px] border bg-[#1A1D21] px-4 py-3 text-sm leading-relaxed text-[#F5F2EC] placeholder:text-[#76716A] outline-none transition-all ${
                            inquiryErrors.message
                              ? 'border-red-400/80 focus:border-red-400 focus:ring-2 focus:ring-red-400/20'
                              : 'border-[#2E3238] hover:border-[#4A4F57] focus:border-[#C69763] focus:ring-2 focus:ring-[#C69763]/20'
                          }`}
                        />
                        {inquiryErrors.message && (
                          <p className="text-xs font-medium text-red-400">{inquiryErrors.message}</p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                        <p className="font-mono text-[11px] text-[#8D877E]">
                          Confidential · Routed to Content Studio
                        </p>
                        <AvaraButton
                          type="submit"
                          variant="default"
                          color="#C69763"
                          loading={inquirySubmitting}
                          className="rounded-[4px] px-7 text-sm font-semibold text-[#0E1012] whitespace-nowrap shrink-0 hover:brightness-105"
                        >
                          <span className="inline-flex items-center gap-2 text-[#0E1012]">
                            <span>Send Inquiry</span>
                            <ArrowRight className="size-4" aria-hidden="true" />
                          </span>
                        </AvaraButton>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter company={data.company} subsidiaries={data.subsidiaries} />
    </div>
  );
}
