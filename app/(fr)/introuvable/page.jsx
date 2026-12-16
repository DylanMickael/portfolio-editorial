import { NotFound, notFoundMeta } from '@/components/views/Pages';

export const metadata = notFoundMeta('fr');
export default function Page() { return <NotFound l="fr" />; }
