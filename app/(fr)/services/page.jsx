import { ServicesHub, servicesMeta } from '@/components/views/Services';

export const metadata = servicesMeta('fr');
export default function Page() { return <ServicesHub l="fr" />; }
