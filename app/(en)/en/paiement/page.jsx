import { Payment, paymentMeta } from '@/components/views/Pages';

export const metadata = paymentMeta('en');
export default function Page() { return <Payment l="en" />; }
