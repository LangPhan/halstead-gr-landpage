'use client';

import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  TimelineRulerBlock,
  type TimelineRulerItem,
} from '@/components/custom/blocks/TimelineRulerBlock';
import { EDITORIAL_EASE } from '@/components/motion-primitives';
import {
  filterTimelineByCategory,
  getAvailableTimelineCategories,
  sortTimelineMilestones,
} from '@/lib/cms-logic';
import type { TimelineMilestone } from '@/lib/cms-types';

const CHRONICLE_STEP_MS = 5200;

interface CreativeTimelineStageProps {
  milestones: TimelineMilestone[];
  foundedYear: number;
}

export function CreativeTimelineStage({
  milestones,
  foundedYear,
}: CreativeTimelineStageProps) {
  const [timelineOrder, setTimelineOrder] = useState<'asc' | 'desc'>('asc');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Eras');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const categories = useMemo(
    () => getAvailableTimelineCategories(milestones),
    [milestones]
  );

  const visibleMilestones = useMemo(() => {
    const filtered = filterTimelineByCategory(milestones, selectedCategory);
    return sortTimelineMilestones(filtered, timelineOrder);
  }, [milestones, selectedCategory, timelineOrder]);

  const count = visibleMilestones.length;
  const safeIndex = Math.min(activeIndex, Math.max(0, count - 1));
  const currentEntry = visibleMilestones[safeIndex] ?? null;

  const progressFraction = count > 1 ? safeIndex / (count - 1) : 1;

  const handleSelectIndex = useCallback((idx: number, stopPlayback = true) => {
    setActiveIndex(idx);
    if (stopPlayback) {
      setIsPlaying(false);
    }
  }, []);

  const handleStep = useCallback(
    (delta: 1 | -1) => {
      if (count <= 1) return;
      setActiveIndex((prev) => ((prev + delta) % count + count) % count);
      setIsPlaying(false);
    },
    [count]
  );

  // Guided Chronicle Playback timer
  useEffect(() => {
    if (!isPlaying || count <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, CHRONICLE_STEP_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, count]);

  const rulerItems: TimelineRulerItem[] = useMemo(
    () =>
      visibleMilestones.map((entry) => ({
        id: entry.id,
        date: entry.dateLabel || String(entry.year),
        title: entry.title,
        value: entry.metricValue,
        description: entry.metricCaption,
        image: entry.image,
        content: (
          <div className="space-y-4 pt-3 border-t border-white/10 mt-4">
            <p className="text-sm leading-7 text-[#C8C2B8]">{entry.summary}</p>
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#A8A298]">
              <span className="font-mono text-[#E4C29B] tabular-nums">{entry.year}</span>
              <span aria-hidden="true">·</span>
              <span>{entry.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px] text-[#8D877E] tabular-nums">
                Year {Math.max(1, entry.year - foundedYear + 1)} of chronicle
              </span>
            </div>
          </div>
        ),
      })),
    [visibleMilestones, foundedYear]
  );

  return (
    <div data-testid="interactive-timeline" className="space-y-7">
      {/* Dual-Mode Controls: Era Category Lens + Playback + Sort Order */}
      <div className="flex flex-col gap-4 border-y border-white/10 py-5 lg:flex-row lg:items-center lg:justify-between">
        {/* Era Lens Filter with Sliding Bronze Indicator */}
        <div
          role="group"
          aria-label="Filter timeline by era category"
          className="flex flex-wrap items-center gap-1"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(0);
                  setIsPlaying(false);
                }}
                className={`relative cursor-pointer rounded-[4px] px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#C69763] ${
                  isActive ? 'text-[#0E1012]' : 'text-[#A8A298] hover:text-[#FAF8F4]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="timeline-era-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-[4px] bg-[#C69763]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Playback + Chronological Sort Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {count > 1 && (
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-pressed={isPlaying}
              className={`inline-flex h-8 cursor-pointer items-center gap-2 rounded-[4px] border px-3 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#C69763] ${
                isPlaying
                  ? 'border-[#C69763] bg-[#C69763]/20 text-[#E4C29B]'
                  : 'border-white/15 bg-white/[0.04] text-[#F5F2EC] hover:border-[#C69763]/60'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="size-3.5 text-[#C69763]" aria-hidden="true" />
                  <span>Pause Chronicle</span>
                </>
              ) : (
                <>
                  <Play className="size-3.5 text-[#C69763]" aria-hidden="true" />
                  <span>Play Chronicle</span>
                </>
              )}
            </button>
          )}

          {count > 1 && (
            <div
              role="group"
              aria-label="Step through timeline milestones"
              className="inline-flex h-8 items-center rounded-[4px] border border-white/15 bg-white/[0.04] p-0.5"
            >
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous milestone"
                className="inline-flex size-7 cursor-pointer items-center justify-center rounded-[3px] text-[#D4CEC3] transition-colors hover:bg-white/10 hover:text-[#FAF8F4] focus-visible:outline-2 focus-visible:outline-[#C69763]"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next milestone"
                className="inline-flex size-7 cursor-pointer items-center justify-center rounded-[3px] text-[#D4CEC3] transition-colors hover:bg-white/10 hover:text-[#FAF8F4] focus-visible:outline-2 focus-visible:outline-[#C69763]"
              >
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          <div
            role="group"
            aria-label="Timeline sort order"
            className="inline-flex h-8 items-center rounded-[4px] border border-white/15 bg-white/[0.04] p-0.5"
          >
            {(['asc', 'desc'] as const).map((order) => {
              const active = timelineOrder === order;
              return (
                <button
                  key={order}
                  type="button"
                  onClick={() => {
                    setTimelineOrder(order);
                    setActiveIndex(0);
                    setIsPlaying(false);
                  }}
                  className={`relative cursor-pointer rounded-[3px] px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    active ? 'text-[#0E1012]' : 'text-[#C8C2B8] hover:text-[#FAF8F4]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="timeline-order-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-[3px] bg-[#C69763]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {order === 'asc' ? 'Chronological' : 'Newest First'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Continuous Architectural Era Scrubber Track */}
      {count > 1 && (
        <div className="rounded-lg border border-white/10 bg-[#141619] px-5 py-4 sm:px-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#9E988E]">
            <span>
              {currentEntry
                ? `Entry ${String(safeIndex + 1).padStart(2, '0')} of ${String(count).padStart(2, '0')} · ${currentEntry.category}`
                : 'Chronicle'}
            </span>
            <span className="hidden sm:inline text-[#8D877E]">
              Scroll ruler, scrub nodes, or press ← / →
            </span>
          </div>

          <div className="relative pt-2 pb-1">
            {/* Base Track & Spring-Animated Bronze Fill aligned through node centers */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[10px] right-[10px] top-[17px] h-[2px] bg-white/12"
            >
              <motion.div
                className="h-full origin-left bg-[#C69763]"
                initial={false}
                animate={{ width: `${progressFraction * 100}%` }}
                transition={{ type: 'spring', stiffness: 220, damping: 28 }}
              />
            </div>

            {/* Interactive Year Nodes */}
            <div className="relative flex items-center justify-between">
              {visibleMilestones.map((entry, idx) => {
                const isActive = idx === safeIndex;
                const isPast = idx <= safeIndex;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => handleSelectIndex(idx, true)}
                    aria-label={`Jump to ${entry.dateLabel}: ${entry.title}`}
                    aria-current={isActive ? 'step' : undefined}
                    className="group relative flex cursor-pointer flex-col items-center gap-2 focus-visible:outline-2 focus-visible:outline-[#C69763]"
                  >
                    <span className="relative flex size-5 items-center justify-center">
                      {isActive && (
                        <motion.span
                          layoutId="timeline-scrubber-ring"
                          transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                          className="absolute inset-0 rounded-full border border-[#C69763] bg-[#C69763]/20"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`relative z-10 size-2 rounded-full transition-colors ${
                          isActive
                            ? 'bg-[#E4C29B]'
                            : isPast
                              ? 'bg-[#C69763]'
                              : 'bg-white/30 group-hover:bg-white/65'
                        }`}
                      />
                    </span>
                    <span
                      className={`font-mono text-[11px] tabular-nums transition-colors ${
                        isActive
                          ? 'text-[#FAF8F4] font-medium'
                          : 'text-[#8D877E] group-hover:text-[#D4CEC3]'
                      }`}
                    >
                      {entry.dateLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Playback Sweep Bar */}
          {isPlaying && (
            <div className="mt-3 h-[1.5px] w-full overflow-hidden bg-white/10">
              <motion.div
                key={`chronicle-sweep-${safeIndex}-${selectedCategory}-${timelineOrder}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: CHRONICLE_STEP_MS / 1000, ease: 'linear' }}
                className="h-full w-full origin-left bg-[#E4C29B]"
              />
            </div>
          )}
        </div>
      )}

      {/* Unified Dark Obsidian Exhibition Avara UI TimelineRulerBlock */}
      <motion.div
        key={`${selectedCategory}-${timelineOrder}`}
        initial={{ opacity: 0.65, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
      >
        <TimelineRulerBlock
          key={`${selectedCategory}-${timelineOrder}-${visibleMilestones.map((m) => m.id).join('-')}`}
          items={rulerItems}
          color="#C69763"
          defaultIndex={0}
          activeIndex={safeIndex}
          onIndexChange={(idx) => setActiveIndex(idx)}
          className="rounded-lg border-white/12 bg-[#16181B] text-[#F5F2EC]"
        />
      </motion.div>

      {/* Interactive Chronological Quick-Jump Deck */}
      <div
        role="group"
        aria-label="Jump to timeline milestone"
        className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4 lg:grid-cols-7"
      >
        {visibleMilestones.map((entry, idx) => {
          const isCurrent = idx === safeIndex;
          return (
            <button
              key={entry.id}
              type="button"
              aria-pressed={isCurrent}
              onClick={() => handleSelectIndex(idx, true)}
              className={`relative cursor-pointer rounded-[4px] border px-3.5 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#C69763] ${
                isCurrent
                  ? 'border-[#C69763] bg-[#C69763]/14 text-[#FAF8F4]'
                  : 'border-white/10 bg-[#16181B] text-[#A8A298] hover:border-white/25 hover:text-[#FAF8F4]'
              }`}
            >
              {isCurrent && (
                <motion.span
                  layoutId="timeline-jump-top-rule"
                  transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#C69763]"
                  aria-hidden="true"
                />
              )}
              <div
                className={`font-mono text-xs tabular-nums ${
                  isCurrent ? 'text-[#E4C29B]' : 'text-[#8D877E]'
                }`}
              >
                {entry.dateLabel}
              </div>
              <div className="mt-1 truncate text-xs font-medium">{entry.title}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
