import { Payment, paymentMeta } from '@/components/views/Pages';

export const metadata = paymentMeta('fr');
export default function Page() { return <Payment l="fr" />; }
