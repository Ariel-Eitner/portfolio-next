import CognitiveDebtPaperPage from '@/components/pages/CognitiveDebtPaperPage';
import { getCopy } from '@/data/copy';
import { buildMetadata } from '@/lib/seo';
export const metadata = buildMetadata('es', getCopy('es'), 'cognitiveDebtResearch');
export default function Page() { return <CognitiveDebtPaperPage lang='es' />; }
