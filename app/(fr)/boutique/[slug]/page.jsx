import { ProductRoute, productMeta, productSlugs } from '@/components/views/Shop';

export const dynamicParams = false;
export const generateStaticParams = productSlugs;
export async function generateMetadata({ params }) { return productMeta('fr', (await params).slug); }
export default async function Page({ params }) { return <ProductRoute l="fr" slug={(await params).slug} />; }
