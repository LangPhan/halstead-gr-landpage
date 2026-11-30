'use client';

import Link from 'next/link';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BrandMark } from '@/components/brand-mark';

interface SiteHeaderProps {
  brandName: string;
  mode?: 'public' | 'admin';
  variant?: 'dark' | 'light';
}

const PUBLIC_NAV = [
  { label: 'Story', href: '/#story' },
  { label: 'Timeline', href: '/#timeline' },
  { label: 'Subsidiaries', href: '/#subsidiaries' },
  { label: 'Vision', href: '/#vision' },
];

export function SiteHeader({
  brandName,
  mode = 'public',
  variant = 'dark',
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const isDark = variant === 'dark';

  return (
    <header
      className={
        isDark
          ? 'sticky top-0 z-40 border-b border-white/10 bg-[#0E1012]/90 text-[#F5F2EC] backdrop-blur-md'
          : 'sticky top-0 z-40 border-b border-border bg-[#F5F2EC]/95 text-foreground backdrop-blur-md'
      }
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-2.5 px-4 sm:gap-8 sm:px-6 lg:px-12">
        {/* Zone 1: Luxury monogram crest + editorial brand wordmark */}
        <Link
          href="/"
          className={
            isDark
              ? 'group inline-flex items-center gap-2.5 font-serif text-[18px] sm:text-[21px] font-medium tracking-[-0.015em] text-[#F5F2EC] whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69763]'
              : 'group inline-flex items-center gap-2.5 font-serif text-[18px] sm:text-[21px] font-medium tracking-[-0.015em] text-foreground whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A6B3F]'
          }
        >
          <BrandMark size="sm" className="transition-transform duration-300 group-hover:scale-[1.04]" />
          <span>{brandName}</span>
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className={
            isDark
              ? 'hidden md:flex items-center gap-9 text-[13px] font-medium tracking-[0.02em] text-[#C8C2B8]'
              : 'hidden md:flex items-center gap-9 text-[13px] font-medium tracking-[0.02em] text-muted-foreground'
          }
        >
          {PUBLIC_NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={
                isDark
                  ? 'whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#F5F2EC] underline-offset-8 hover:underline decoration-[#C69763] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69763]'
                  : 'whitespace-nowrap shrink-0 py-1 transition-colors hover:text-foreground underline-offset-8 hover:underline decoration-[#9A6B3F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A6B3F]'
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: Single refined primary action + mobile menu toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {mode === 'admin' ? (
            <Link
              href="/"
              className="inline-flex h-9 items-center justify-center rounded-[4px] bg-[#161513] px-3 sm:px-4 text-xs font-medium tracking-[0.03em] text-[#F5F2EC] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2B2824] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3F]"
            >
              View Live Site
            </Link>
          ) : (
            <Link
              href="/admin"
              className={
                isDark
                  ? 'inline-flex h-9 items-center justify-center rounded-[4px] border border-[#C69763]/55 bg-[#C69763]/12 px-3 sm:px-4 text-xs font-medium tracking-[0.03em] text-[#F5F2EC] whitespace-nowrap shrink-0 transition-colors hover:border-[#C69763] hover:bg-[#C69763] hover:text-[#0E1012] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69763]'
                  : 'inline-flex h-9 items-center justify-center rounded-[4px] bg-[#161513] px-3 sm:px-4 text-xs font-medium tracking-[0.03em] text-[#F5F2EC] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2B2824] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B3F]'
              }
            >
              Content Studio
            </Link>
          )}

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className={
              isDark
                ? 'inline-flex size-10 items-center justify-center rounded-[4px] border border-white/15 text-[#F5F2EC] md:hidden transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#C69763]'
                : 'inline-flex size-10 items-center justify-center rounded-[4px] border border-border text-foreground md:hidden transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-[#9A6B3F]'
            }
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle Bronze Reading Depth Progress Hairline */}
      {mode === 'public' && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[1.5px] w-full origin-left bg-[#C69763]"
        />
      )}

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className={
            isDark
              ? 'border-t border-white/10 bg-[#141619] px-6 py-4 md:hidden'
              : 'border-t border-border bg-card px-6 py-4 md:hidden'
          }
        >
          <div className="flex flex-col gap-1">
            {PUBLIC_NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={
                  isDark
                    ? 'flex min-h-[44px] items-center rounded-[4px] px-3 text-sm font-medium text-[#F5F2EC] transition-colors hover:bg-white/10'
                    : 'flex min-h-[44px] items-center rounded-[4px] px-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary'
                }
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={mode === 'admin' ? '/' : '/admin'}
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-[4px] bg-[#C69763] px-4 text-sm font-semibold text-[#0E1012]"
            >
              {mode === 'admin' ? 'View Live Site' : 'Open Content Studio'}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
