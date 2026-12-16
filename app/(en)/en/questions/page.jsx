import { Questions, questionsMeta } from '@/components/views/Pages';

export const metadata = questionsMeta('en');
export default function Page() { return <Questions l="en" />; }
