import PlatformPage from '@/components/PlatformPage';
import { PAGES } from '@/data/pages';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata(PAGES.home);

export default function Page() {
  return <PlatformPage content={PAGES.home} />;
}
