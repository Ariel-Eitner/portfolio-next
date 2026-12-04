import Link from 'next/link';
import PaperPdfViewer from '@/components/papers/PaperPdfViewer';
import { cognitiveDebtPaper as paper } from '@/data/cognitive-debt';
import { path, type Lang } from '@/i18n/config';

export default function CognitiveDebtPdfPage({ lang }: { lang: Lang }) {
  const es = lang === 'es';
  return <main id='contenido' className='container-page py-8 sm:py-12'>
    <Link href={path('cognitiveDebtResearch', lang)} className='text-sm text-accent hover:text-ink'>← {es ? 'Volver a la lectura web' : 'Back to web reading'}</Link>
    <p className='eyebrow mt-8 text-ink-muted'>{es ? 'Documento original' : 'Original document'} · PDF · 16 {es ? 'páginas' : 'pages'}</p>
    <h1 lang='es' className='mt-4 max-w-4xl text-h3 font-semibold'>{paper.title}</h1>
    <p className='mt-3 text-sm text-ink-muted'>Ariel Eitner · {es ? '3 de diciembre de 2026' : 'December 3, 2026'}</p>
    <PaperPdfViewer lang={lang} />
    <p className='mt-5 max-w-2xl text-sm leading-relaxed text-ink-muted'>{es ? 'Para buscar, seleccionar texto o escuchar el contenido con un lector de pantalla, usá la ' : 'To search, select text or use a screen reader, use the '}<Link href={path('cognitiveDebtResearch', lang)} className='text-accent underline underline-offset-4'>{es ? 'versión web completa' : 'complete web version'}</Link>.</p>
    <noscript><p className='mt-4'>{es ? 'Activá JavaScript para cambiar de página y usar el zoom. También podés abrir el PDF en el visor del navegador.' : 'Enable JavaScript for page navigation and zoom, or open the PDF in your browser viewer.'}</p></noscript>
  </main>;
}
