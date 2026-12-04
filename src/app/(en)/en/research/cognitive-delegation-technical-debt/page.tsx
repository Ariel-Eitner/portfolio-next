import CognitiveDebtPaperPage from '@/components/pages/CognitiveDebtPaperPage';
import { getCopy } from '@/data/copy';
import { buildMetadata } from '@/lib/seo';
export const metadata = buildMetadata('en', getCopy('en'), 'cognitiveDebtResearch');
export default function Page() { return <CognitiveDebtPaperPage lang='en' />; }
