import { ServicesHub, servicesMeta } from '@/components/views/Services';

export const metadata = servicesMeta('en');
export default function Page() { return <ServicesHub l="en" />; }
