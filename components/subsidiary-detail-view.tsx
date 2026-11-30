'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Globe, PencilLine } from 'lucide-react';
import { Accordion } from '@/components/custom/blocks/Accordion';
import { SafeImage } from '@/components/safe-image';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import type { CmsData, Subsidiary } from '@/lib/cms-types';

interface SubsidiaryDetailViewProps {
  data: CmsData;
  subsidiary: Subsidiary;
  previousSubsidiary: Subsidiary | null;
  nextSubsidiary: Subsidiary | null;
}

export function SubsidiaryDetailView({
  data,
  subsidiary,
  previousSubsidiary,
  nextSubsidiary,
}: SubsidiaryDetailViewProps) {
  const capabilityItems = subsidiary.capabilities.map((cap, idx) => ({
    value: `cap-${idx}`,
    title: `${String(idx + 1).padStart(2, '0')}. ${cap.title}`,
    content: [cap.detail],
  }));

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader brandName={data.company.name} mode="public" variant="dark" />

      <main className="flex-1">
        {/* Cinematic Obsidian Subsidiary Dossier Header */}
        <section className="relative overflow-hidden border-b border-white/10 bg-[#0E1012] text-[#F5F2EC]">
          <div className="mx-auto max-w-[1320px] px-6 py-12 lg:px-12 lg:py-16">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-xs text-[#A8A298]"
              >
                <Link
                  href="/#subsidiaries"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F5F2EC] transition-colors hover:text-[#E4C29B]"
                >
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                  <span>All Subsidiaries</span>
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[#C69763]">{subsidiary.sector}</span>
                <span aria-hidden="true">/</span>
                <span className="text-[#F5F2EC]">{subsidiary.name}</span>
              </nav>

              <Link
                href="/admin?tab=subsidiaries"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E4C29B] hover:underline underline-offset-4"
              >
                <PencilLine className="size-3.5" aria-hidden="true" />
                <span>Edit Profile in Content Studio</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between lg:col-span-6 lg:pr-6"
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8B1A6]">
                    <span className="font-medium text-[#C69763]">{subsidiary.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span>{subsidiary.headquarters}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      Est. {subsidiary.foundedYear} / Joined Group {subsidiary.acquiredYear}
                    </span>
                  </div>

                  <h1 className="font-serif text-[clamp(2.4rem,4.4vw,4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#FAF8F4] text-balance">
                    {subsidiary.name}
                  </h1>

                  <p className="max-w-xl text-base leading-8 text-[#D4CEC3] lg:text-[18px]">
                    {subsidiary.tagline}
                  </p>
                </div>

                <div className="mt-10 border-t border-white/15 pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] tracking-[0.06em] text-[#9E988E]">
                        Operating Leadership
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#FAF8F4]">
                        {subsidiary.ceoName}
                        <span className="font-normal text-[#B8B1A6]">
                          {' '}
                          · {subsidiary.ceoTitle}
                        </span>
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C8C2B8]">
                      <Globe className="size-3.5 text-[#C69763]" aria-hidden="true" />
                      <span>{subsidiary.websiteDomain}</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6"
              >
                <figure className="flex h-full flex-col gap-3">
                  <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-[6px] border border-white/15 bg-[#16181B] lg:min-h-[380px]">
                    <SafeImage
                      src={subsidiary.image}
                      alt={subsidiary.imageCaption || subsidiary.name}
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      fallbackLabel={subsidiary.name}
                    />
                  </div>
                  <figcaption className="font-serif text-xs italic text-[#A8A298]">
                    {subsidiary.imageCaption || `${subsidiary.name} — ${subsidiary.headquarters}`}
                  </figcaption>
                </figure>
              </motion.div>
            </div>

            {/* 4-Column Quantified Performance Ledger */}
            <div className="mt-16 grid grid-cols-2 border-t border-white/15 pt-10 lg:grid-cols-4">
              {subsidiary.keyMetrics.map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.16 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`${idx > 0 ? 'lg:border-l lg:border-white/12 lg:pl-8' : ''} pr-6 pb-6 lg:pb-0`}
                >
                  <p className="text-xs text-[#A8A298]">{metric.label}</p>
                  <p className="mt-1 font-mono text-3xl font-normal tracking-tight text-[#FAF8F4] tabular-nums lg:text-4xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-[#8D877E]">{metric.context}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Warm Archival Travertine Monograph Narrative + Institutional Ledger */}
        <section className="border-b border-border bg-[#F5F2EC]">
          <div className="mx-auto max-w-[1320px] px-6 py-20 lg:px-12 lg:py-24">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7 space-y-6"
              >
                <p className="text-xs font-medium tracking-[0.08em] text-[#9A6B3F]">
                  Industrial Mandate
                </p>
                <h2 className="font-serif text-3xl font-normal tracking-tight text-foreground lg:text-4xl">
                  Engineering profile and operational thesis.
                </h2>
                <p className="max-w-prose text-base leading-8 text-[#292724] first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-normal first-letter:leading-[0.82] first-letter:text-[#141311]">
                  {subsidiary.summary}
                </p>
                <p className="max-w-prose text-base leading-8 text-muted-foreground">
                  {subsidiary.editorialOverview}
                </p>

                {capabilityItems.length > 0 && (
                  <div className="pt-8 space-y-4">
                    <h3 className="font-serif text-2xl font-normal text-foreground">
                      Core Engineering Capabilities
                    </h3>
                    <Accordion
                      type="single"
                      collapsible
                      defaultValue={capabilityItems[0]?.value}
                      variant="bracket"
                      accordionData={capabilityItems}
                    />
                  </div>
                )}
              </motion.div>

              <aside className="lg:col-span-5 space-y-8">
                {/* Institutional Fact Sheet */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-lg border border-border bg-card p-7 lg:p-8"
                >
                  <h3 className="font-serif text-xl font-normal text-foreground mb-5">
                    Operating Ledger
                  </h3>
                  <dl className="divide-y divide-border text-sm">
                    <div className="flex justify-between gap-4 py-3.5">
                      <dt className="text-muted-foreground">Primary Sector</dt>
                      <dd className="font-medium text-[#9A6B3F]">{subsidiary.sector}</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3.5">
                      <dt className="text-muted-foreground">Headquarters</dt>
                      <dd className="font-medium text-foreground text-right">
                        {subsidiary.headquarters}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3.5">
                      <dt className="text-muted-foreground">Chief Executive</dt>
                      <dd className="font-medium text-foreground text-right">
                        {subsidiary.ceoName}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3.5">
                      <dt className="text-muted-foreground">Audited Revenue</dt>
                      <dd className="font-mono font-medium text-foreground tabular-nums">
                        ${subsidiary.annualRevenueMillions}M
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3.5">
                      <dt className="text-muted-foreground">Workforce</dt>
                      <dd className="font-mono font-medium text-foreground tabular-nums">
                        {subsidiary.employees.toLocaleString()} specialists
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3.5">
                      <dt className="text-muted-foreground">Group Ownership</dt>
                      <dd className="font-mono font-medium text-foreground tabular-nums">
                        Since {subsidiary.acquiredYear}
                      </dd>
                    </div>
                  </dl>
                </motion.div>

                {/* Animated Subsidiary Milestones Chronicle */}
                {subsidiary.milestones.length > 0 && (
                  <div className="rounded-lg border border-border bg-card p-7 lg:p-8">
                    <h3 className="font-serif text-xl font-normal text-foreground mb-6">
                      Company Milestones
                    </h3>
                    <div className="relative pl-6">
                      <motion.span
                        aria-hidden="true"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-[#9A6B3F]/45"
                      />
                      <ol className="space-y-6">
                        {subsidiary.milestones.map((item, idx) => (
                          <motion.li
                            key={`${item.year}-${idx}`}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{
                              duration: 0.45,
                              delay: idx * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="relative"
                          >
                            <span
                              aria-hidden="true"
                              className="absolute -left-6 top-1.5 size-2.5 rounded-full border border-[#9A6B3F] bg-[#FDFCFA]"
                            />
                            <div className="font-mono text-xs font-medium text-[#9A6B3F] tabular-nums">
                              {item.year}
                            </div>
                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                              {item.event}
                            </p>
                          </motion.li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </section>

        {/* Next / Previous Portfolio Navigation */}
        <section className="bg-[#FDFCFA]">
          <div className="mx-auto max-w-[1320px] px-6 py-14 lg:px-12">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {previousSubsidiary ? (
                <Link
                  href={`/subsidiaries/${previousSubsidiary.slug}`}
                  className="group flex flex-col gap-1.5 rounded-lg border border-border bg-[#F5F2EC] p-7 transition-colors hover:border-[#9A6B3F]"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                    <span>Previous Subsidiary</span>
                  </span>
                  <span className="font-serif text-2xl font-normal text-foreground group-hover:text-[#9A6B3F]">
                    {previousSubsidiary.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {previousSubsidiary.sector} · {previousSubsidiary.headquarters}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextSubsidiary && (
                <Link
                  href={`/subsidiaries/${nextSubsidiary.slug}`}
                  className="group flex flex-col items-end gap-1.5 rounded-lg border border-border bg-[#F5F2EC] p-7 text-right transition-colors hover:border-[#9A6B3F]"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span>Next Subsidiary</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-serif text-2xl font-normal text-foreground group-hover:text-[#9A6B3F]">
                    {nextSubsidiary.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {nextSubsidiary.sector} · {nextSubsidiary.headquarters}
                  </span>
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter company={data.company} subsidiaries={data.subsidiaries} />
    </div>
  );
}
