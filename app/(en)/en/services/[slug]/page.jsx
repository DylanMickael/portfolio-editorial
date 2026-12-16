import { ServicePage, serviceMeta, serviceSlugs } from '@/components/views/Services';

export const dynamicParams = false;
export const generateStaticParams = serviceSlugs;
export async function generateMetadata({ params }) { return serviceMeta('en', (await params).slug); }
export default async function Page({ params }) { return <ServicePage l="en" slug={(await params).slug} />; }
