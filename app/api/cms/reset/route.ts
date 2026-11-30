import { NextResponse } from 'next/server';
import { resetCmsData } from '@/lib/cms-store';

export const dynamic = 'force-dynamic';

export async function POST() {
  const data = await resetCmsData();
  return NextResponse.json(data);
}
