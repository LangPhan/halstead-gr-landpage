import { notFound } from 'next/navigation';
import { SubsidiaryDetailView } from '@/components/subsidiary-detail-view';
import { readCmsData } from '@/lib/cms-store';

export const dynamic = 'force-dynamic';

interface SubsidiaryPageProps {
  params: Promise<{ slug: string }>;
}

export default async function SubsidiaryPage({ params }: SubsidiaryPageProps) {
  const { slug } = await params;
  const data = await readCmsData();

  const index = data.subsidiaries.findIndex((s) => s.slug === slug);
  if (index === -1) {
    notFound();
  }

  const subsidiary = data.subsidiaries[index];
  const previousSubsidiary = index > 0 ? data.subsidiaries[index - 1] : null;
  const nextSubsidiary =
    index < data.subsidiaries.length - 1 ? data.subsidiaries[index + 1] : null;

  return (
    <SubsidiaryDetailView
      data={data}
      subsidiary={subsidiary}
      previousSubsidiary={previousSubsidiary}
      nextSubsidiary={nextSubsidiary}
    />
  );
}
