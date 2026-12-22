import { getCmsBundle } from '@/lib/cms';
import { ShowcaseClient } from '@/components/showcase/ShowcaseClient';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const data = await getCmsBundle();
  return <ShowcaseClient data={data} />;
}
