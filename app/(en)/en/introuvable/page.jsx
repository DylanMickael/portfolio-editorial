import { NotFound, notFoundMeta } from '@/components/views/Pages';

export const metadata = notFoundMeta('en');
export default function Page() { return <NotFound l="en" />; }
