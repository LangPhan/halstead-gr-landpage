'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Compass,
  Layers,
  Pause,
  Play,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { EDITORIAL_EASE } from '@/components/motion-primitives';
import { SafeImage } from '@/components/safe-image';
import type { StoryChapter, Subsidiary } from '@/lib/cms-types';

const CHAPTER_ICONS = [BookOpen, Building2, Layers, Compass];
const AUTO_ADVANCE_MS = 6500;

interface InteractiveStoryStageProps {
  chapters: StoryChapter[];
  subsidiaries: Subsidiary[];
}

export function InteractiveStoryStage({
  chapters,
  subsidiaries,
}: InteractiveStoryStageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isTourPlaying, setIsTourPlaying] = useState(false);

  const count = chapters.length;
  const safeIndex = Math.min(activeIndex, Math.max(0, count - 1));
  const activeChapter = chapters[safeIndex];

  const selectChapter = useCallback(
    (nextIndex: number, stopTour = true) => {
      if (count <= 1) return;
      const wrapped = ((nextIndex % count) + count) % count;
      setDirection(wrapped >= safeIndex ? 1 : -1);
      setActiveIndex(wrapped);
      if (stopTour) {
        setIsTourPlaying(false);
      }
    },
    [count, safeIndex]
  );

  const handleStep = useCallback(
    (delta: 1 | -1) => {
      if (count <= 1) return;
      setDirection(delta);
      setActiveIndex((prev) => ((prev + delta) % count + count) % count);
      setIsTourPlaying(false);
    },
    [count]
  );

  // Guided Auto-Story Tour timer
  useEffect(() => {
    if (!isTourPlaying || count <= 1) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isTourPlaying, count]);

  if (!activeChapter) return null;

  const linkedSubsidiary = subsidiaries[safeIndex % Math.max(1, subsidiaries.length)] ?? null;

  return (
    <div data-testid="interactive-story-stage" className="space-y-8">
      {/* Guided Monograph Control Ribbon */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs tracking-[0.06em] text-muted-foreground tabular-nums">
            Chapter {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <span className="h-3.5 w-px bg-border" aria-hidden="true" />
          <span className="text-xs font-medium text-[#9A6B3F]">{activeChapter.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsTourPlaying((prev) => !prev)}
            aria-pressed={isTourPlaying}
            className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-[4px] border px-3.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#9A6B3F] ${
              isTourPlaying
                ? 'border-[#9A6B3F] bg-[#9A6B3F] text-[#FDFCFA]'
                : 'border-border bg-card text-foreground hover:border-[#9A6B3F] hover:text-[#9A6B3F]'
            }`}
          >
            {isTourPlaying ? (
              <>
                <Pause className="size-3.5" aria-hidden="true" />
                <span>Pause Story Tour</span>
              </>
            ) : (
              <>
                <Play className="size-3.5" aria-hidden="true" />
                <span>Guided Story Tour</span>
              </>
            )}
          </button>

          <div
            role="group"
            aria-label="Step through story chapters"
            className="inline-flex items-center rounded-[4px] border border-border bg-card p-0.5"
          >
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous story chapter"
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[3px] text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-[#9A6B3F]"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next story chapter"
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[3px] text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-[#9A6B3F]"
            >
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Split Exhibition Stage */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left 4 Cols: Kinetic Chapter Rail */}
        <div
          role="tablist"
          aria-label="Monograph story chapters"
          className="lg:col-span-4 flex flex-col divide-y divide-border border-y border-border"
        >
          {chapters.map((chapter, idx) => {
            const Icon = CHAPTER_ICONS[idx % CHAPTER_ICONS.length];
            const isActive = idx === safeIndex;
            return (
              <button
                key={chapter.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => selectChapter(idx, true)}
                className={`group relative cursor-pointer py-5 pl-5 pr-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#9A6B3F] ${
                  isActive ? 'bg-[#FDFCFA]' : 'hover:bg-[#FDFCFA]/60'
                }`}
              >
                {/* Gliding Architectural Indicator Bar */}
                {isActive && (
                  <motion.span
                    layoutId="story-active-rail"
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    className="absolute inset-y-0 left-0 w-[2px] bg-[#9A6B3F]"
                    aria-hidden="true"
                  />
                )}

                <div className="flex items-start gap-3.5">
                  <span
                    className={`mt-0.5 font-mono text-xs tabular-nums transition-colors ${
                      isActive
                        ? 'text-[#9A6B3F] font-medium'
                        : 'text-muted-foreground group-hover:text-foreground'
                    }`}
                  >
                    {chapter.chapterNumber}
                  </span>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-serif text-lg leading-snug transition-colors ${
                          isActive
                            ? 'text-foreground'
                            : 'text-muted-foreground group-hover:text-foreground'
                        }`}
                      >
                        {chapter.title}
                      </span>
                      <Icon
                        className={`size-4 shrink-0 transition-colors ${
                          isActive ? 'text-[#9A6B3F]' : 'text-muted-foreground/60'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {chapter.subtitle}
                    </p>
                  </div>
                </div>

                {/* Guided Story Tour Sweep Hairline */}
                {isActive && isTourPlaying && (
                  <motion.span
                    key={`tour-sweep-${chapter.id}-${safeIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                    className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#9A6B3F]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right 8 Cols: Animated Monograph Exhibition Canvas */}
        <div
          role="tabpanel"
          aria-label={activeChapter.title}
          className="lg:col-span-8 min-h-[430px]"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={activeChapter.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 22 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -18 }}
              transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 gap-8 rounded-lg border border-border bg-[#FDFCFA] p-6 sm:p-8 lg:grid-cols-12 lg:p-10"
            >
              {/* Narrative Column */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-7">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.06em] text-[#9A6B3F]">
                    <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
                      Chapter {activeChapter.chapterNumber}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeChapter.subtitle}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-normal leading-tight tracking-[-0.015em] text-foreground sm:text-3xl">
                    {activeChapter.title}
                  </h3>

                  <p className="text-[15px] leading-8 text-[#292724] first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-normal first-letter:leading-[0.82] first-letter:text-[#141311]">
                    {activeChapter.narrative}
                  </p>
                </div>

                {/* Quantified Proof Metric + Interactive Cross-Link */}
                <div className="space-y-5 border-t border-border pt-6">
                  <div>
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.12, ease: EDITORIAL_EASE }}
                      className="font-mono text-3xl font-normal tracking-tight text-foreground tabular-nums lg:text-4xl"
                    >
                      {activeChapter.proofMetric}
                    </motion.div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {activeChapter.proofLabel}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-medium">
                    {linkedSubsidiary && (
                      <Link
                        href={`/subsidiaries/${linkedSubsidiary.slug}`}
                        className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-[#9A6B3F] underline-offset-4 hover:underline"
                      >
                        <span>Inspect {linkedSubsidiary.name}</span>
                        <ArrowUpRight className="size-3.5 text-[#9A6B3F]" aria-hidden="true" />
                      </Link>
                    )}

                    <a
                      href="#timeline"
                      className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span>View in Chronicle</span>
                      <ArrowDownRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Framed Architectural Visual with Gentle Ken Burns Settle */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                <figure className="space-y-3">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-border bg-secondary p-1.5 lg:aspect-[4/4.6]">
                    <motion.div
                      initial={{ scale: 1.07 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1.15, ease: EDITORIAL_EASE }}
                      className="relative h-full w-full overflow-hidden rounded-[3px]"
                    >
                      <SafeImage
                        src={activeChapter.image}
                        alt={activeChapter.caption}
                        sizes="(max-width: 1024px) 100vw, 35vw"
                        fallbackLabel={activeChapter.title}
                      />
                    </motion.div>
                  </div>
                  <figcaption className="font-serif text-xs italic leading-relaxed text-muted-foreground">
                    {activeChapter.caption}
                  </figcaption>
                </figure>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
