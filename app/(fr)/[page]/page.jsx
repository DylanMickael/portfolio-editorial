import { Legal, legalMeta, legalSlugs } from '@/components/views/Pages';

export const dynamicParams = false;
export const generateStaticParams = legalSlugs;
export async function generateMetadata({ params }) { return legalMeta('fr', (await params).page); }
export default async function Page({ params }) { return <Legal l="fr" page={(await params).page} />; }
