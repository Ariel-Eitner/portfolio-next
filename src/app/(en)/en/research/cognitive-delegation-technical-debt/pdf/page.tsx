import type { Metadata } from 'next';
import CognitiveDebtPdfPage from '@/components/pages/CognitiveDebtPdfPage';
import { path } from '@/i18n/config';
export const metadata: Metadata = { title: 'PDF · Deuda técnica por delegación cognitiva · Ariel Eitner', robots: { index: false, follow: true }, alternates: { canonical: path('cognitiveDebtResearch', 'en') } };
export default function Page() { return <CognitiveDebtPdfPage lang='en' />; }
