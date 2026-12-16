import { ProductRoute, productMeta, productSlugs } from '@/components/views/Shop';

export const dynamicParams = false;
export const generateStaticParams = productSlugs;
export async function generateMetadata({ params }) { return productMeta('en', (await params).slug); }
export default async function Page({ params }) { return <ProductRoute l="en" slug={(await params).slug} />; }
