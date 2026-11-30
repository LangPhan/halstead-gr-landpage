import { NextRequest, NextResponse } from 'next/server';
import { validateInquiry } from '@/lib/cms-logic';
import { readCmsData, writeCmsData } from '@/lib/cms-store';
import type { ContactInquiry } from '@/lib/cms-types';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<ContactInquiry>;
    const validation = validateInquiry(body);
    if (!validation.valid) {
      return NextResponse.json(
        { error: 'Please correct the highlighted fields.', errors: validation.errors },
        { status: 400 }
      );
    }

    const current = await readCmsData();
    const inquiry: ContactInquiry = {
      id: `inq-${Date.now()}`,
      name: body.name!.trim(),
      email: body.email!.trim(),
      organization: body.organization!.trim(),
      topic: body.topic || 'Institutional Partnership',
      message: body.message!.trim(),
      submittedAt: new Date().toISOString(),
      status: 'New',
    };

    current.inquiries = [inquiry, ...current.inquiries];
    await writeCmsData(current);

    return NextResponse.json({ inquiry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Unable to submit inquiry right now.' }, { status: 400 });
  }
}
