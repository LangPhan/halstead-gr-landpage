import { NextRequest, NextResponse } from 'next/server';
import {
  ensureUniqueSlug,
  sortTimelineMilestones,
  validateCompanyIdentity,
  validateMilestone,
  validateSubsidiary,
} from '@/lib/cms-logic';
import { readCmsData, writeCmsData } from '@/lib/cms-store';
import type { CmsData, Subsidiary, TimelineMilestone } from '@/lib/cms-types';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await readCmsData();
  return NextResponse.json(data);
}

export async function PUT(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<CmsData> & { section?: string };
    const current = await readCmsData();

    if (body.company) {
      const check = validateCompanyIdentity(body.company);
      if (!check.valid) {
        return NextResponse.json({ error: 'Invalid company identity fields', errors: check.errors }, { status: 400 });
      }
      current.company = { ...current.company, ...body.company };
    }

    if (Array.isArray(body.timeline)) {
      for (const item of body.timeline) {
        const check = validateMilestone(item);
        if (!check.valid) {
          return NextResponse.json({ error: `Invalid milestone: ${item.title || 'Untitled'}`, errors: check.errors }, { status: 400 });
        }
      }
      current.timeline = sortTimelineMilestones(
        body.timeline.map((m: TimelineMilestone) => ({
          ...m,
          year: Number(m.year),
          dateLabel: m.dateLabel?.trim() || String(m.year),
        })),
        'asc'
      );
    }

    if (Array.isArray(body.subsidiaries)) {
      const usedSlugs: string[] = [];
      const sanitized: Subsidiary[] = [];

      for (const sub of body.subsidiaries) {
        const check = validateSubsidiary(sub);
        if (!check.valid) {
          return NextResponse.json({ error: `Invalid subsidiary: ${sub.name || 'Untitled'}`, errors: check.errors }, { status: 400 });
        }
        const safeSlug = ensureUniqueSlug(sub.slug || sub.name, usedSlugs);
        usedSlugs.push(safeSlug);
        sanitized.push({
          ...sub,
          slug: safeSlug,
          employees: Number(sub.employees),
          annualRevenueMillions: Number(sub.annualRevenueMillions),
          foundedYear: Number(sub.foundedYear) || 2015,
          acquiredYear: Number(sub.acquiredYear) || 2020,
        });
      }
      current.subsidiaries = sanitized;
    }

    if (Array.isArray(body.storyChapters)) {
      current.storyChapters = body.storyChapters;
    }

    if (Array.isArray(body.visionPillars)) {
      current.visionPillars = body.visionPillars;
    }

    if (Array.isArray(body.governanceFaq)) {
      current.governanceFaq = body.governanceFaq;
    }

    if (Array.isArray(body.inquiries)) {
      current.inquiries = body.inquiries;
    }

    const saved = await writeCmsData(current);
    return NextResponse.json(saved);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unable to save CMS updates' },
      { status: 400 }
    );
  }
}
