'use client';

import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Masked architectural reveal that glides typography cleanly out of an overflow frame.
 */
export function EditorialReveal({ children, delay = 0, className }: EditorialRevealProps) {
  return (
    <motion.div
      initial={{ y: 18, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.6, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ArchitecturalRuleProps {
  className?: string;
  delay?: number;
  tone?: 'bronze' | 'subtle' | 'dark';
}

/**
 * Hairline divider that draws itself smoothly left-to-right when entering the viewport.
 */
export function ArchitecturalRule({
  className = '',
  delay = 0,
  tone = 'subtle',
}: ArchitecturalRuleProps) {
  const toneClass =
    tone === 'bronze'
      ? 'bg-[#C69763]'
      : tone === 'dark'
        ? 'bg-white/15'
        : 'bg-border';

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      className={`h-px w-full origin-left ${toneClass} ${className}`}
    />
  );
}

export interface CompassChapter {
  id: string;
  num: string;
  label: string;
}

const DEFAULT_CHAPTERS: CompassChapter[] = [
  { id: 'hero', num: '01', label: 'Prologue' },
  { id: 'story', num: '02', label: 'Monograph' },
  { id: 'timeline', num: '03', label: 'Chronicle' },
  { id: 'subsidiaries', num: '04', label: 'Portfolio' },
  { id: 'vision', num: '05', label: 'Mandate' },
];

/**
 * Discreet museum-grade floating chapter compass on wide desktop viewports.
 * Tracks reading position across narrative sections with a gliding bronze marker.
 */
export function StoryCompass({ chapters = DEFAULT_CHAPTERS }: { chapters?: CompassChapter[] }) {
  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? 'hero');

  useEffect(() => {
    const elements = chapters
      .map((ch) => document.getElementById(ch.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [chapters]);

  const isDarkSection = activeId === 'hero' || activeId === 'timeline';

  return (
    <nav
      aria-label="Narrative chapter compass"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 2xl:flex flex-col items-end gap-2.5"
    >
      {chapters.map((chapter) => {
        const isActive = activeId === chapter.id;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => {
              document.getElementById(chapter.id)?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group flex cursor-pointer items-center gap-2.5 py-0.5 text-right focus-visible:outline-2 focus-visible:outline-[#C69763]"
          >
            <span
              className={`font-mono text-[10px] tracking-[0.08em] uppercase transition-all duration-300 ${
                isActive
                  ? isDarkSection
                    ? 'opacity-100 text-[#E4C29B]'
                    : 'opacity-100 text-[#9A6B3F]'
                  : isDarkSection
                    ? 'opacity-0 translate-x-1 text-[#C8C2B8] group-hover:opacity-85 group-hover:translate-x-0'
                    : 'opacity-0 translate-x-1 text-muted-foreground group-hover:opacity-85 group-hover:translate-x-0'
              }`}
            >
              {chapter.num} · {chapter.label}
            </span>

            <span className="relative flex h-4 w-5 items-center justify-end">
              <span
                className={`block h-[1.5px] transition-all duration-300 ${
                  isActive
                    ? 'w-5 bg-[#C69763]'
                    : isDarkSection
                      ? 'w-2.5 bg-white/30 group-hover:w-4 group-hover:bg-white/60'
                      : 'w-2.5 bg-foreground/25 group-hover:w-4 group-hover:bg-foreground/50'
                }`}
              />
              {isActive && (
                <motion.span
                  layoutId="story-compass-active"
                  transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  className="absolute right-0 h-[2px] w-5 bg-[#C69763]"
                />
              )}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
