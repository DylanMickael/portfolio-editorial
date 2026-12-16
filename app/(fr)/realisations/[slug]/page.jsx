import { WorkPage, workMeta, workSlugs } from '@/components/views/Works';

export const dynamicParams = false;
export const generateStaticParams = workSlugs;
export async function generateMetadata({ params }) { return workMeta('fr', (await params).slug); }
export default async function Page({ params }) { return <WorkPage l="fr" slug={(await params).slug} />; }
