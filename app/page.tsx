import { HomeExperience } from '@/components/home-experience';
import { readCmsData } from '@/lib/cms-store';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const data = await readCmsData();
  return <HomeExperience initialData={data} />;
}
