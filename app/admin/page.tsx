import { AdminStudio } from '@/components/admin-studio';
import { readCmsData } from '@/lib/cms-store';

export const dynamic = 'force-dynamic';

interface AdminPageProps {
  searchParams: Promise<{ tab?: string }>;
}

export default async function AdminPage({ searchParams }: AdminPageProps) {
  const { tab } = await searchParams;
  const data = await readCmsData();
  return <AdminStudio initialData={data} initialTab={tab} />;
}
