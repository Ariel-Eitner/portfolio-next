'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cognitiveDebtPaper as paper } from '@/data/cognitive-debt';
import type { Lang } from '@/i18n/config';

export default function PaperPdfViewer({ lang }: { lang: Lang }) {
  const es = lang === 'es';
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [failed, setFailed] = useState(false);
  const button = 'rounded-lg border border-hairline-strong px-3 py-2 text-sm hover:border-accent disabled:cursor-default disabled:opacity-30';
  const changePage = (value: number) => { setPage(value); setFailed(false); };
  return <section aria-label={es ? 'Vista previa del PDF' : 'PDF preview'} className='mt-8'>
    <div className='flex flex-wrap items-center justify-between gap-4 rounded-t-xl border border-hairline-strong bg-raised p-3 sm:p-4'>
      <div className='flex items-center gap-2'>
        <button type='button' className={button} disabled={page === 1} onClick={() => changePage(page - 1)} aria-label={es ? 'Página anterior' : 'Previous page'}>←</button>
        <label className='flex items-center gap-2 text-sm text-ink-muted'>
          {es ? 'Página' : 'Page'}
          <select aria-label={es ? 'Elegir página' : 'Choose page'} value={page} onChange={e => changePage(Number(e.target.value))} className='rounded-md border border-hairline-strong bg-canvas px-2 py-2 text-ink'>
            {Array.from({ length: paper.pages }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
          </select>
          / {paper.pages}
        </label>
        <button type='button' className={button} disabled={page === paper.pages} onClick={() => changePage(page + 1)} aria-label={es ? 'Página siguiente' : 'Next page'}>→</button>
      </div>
      <label className='flex items-center gap-2 text-sm text-ink-muted'>Zoom
        <select value={zoom} onChange={e => setZoom(Number(e.target.value))} className='rounded-md border border-hairline-strong bg-canvas px-2 py-2 text-ink'>
          <option value={1}>{es ? 'Ajustar al ancho' : 'Fit width'}</option><option value={1.5}>150 %</option><option value={2}>200 %</option><option value={2.5}>250 %</option>
        </select>
      </label>
    </div>
    <p className='sr-only' aria-live='polite'>{es ? `Página ${page} de ${paper.pages}` : `Page ${page} of ${paper.pages}`}</p>
    <div tabIndex={0} role='region' aria-label={es ? 'Página del documento; desplazá para recorrer con zoom' : 'Document page; scroll to pan when zoomed'} className='max-h-[78dvh] overflow-auto overscroll-contain rounded-b-xl border-x border-b border-hairline-strong bg-[#25252a] p-2 sm:p-6'>
      {failed ? <p role='alert' className='p-6'>{es ? 'No se pudo cargar esta página. Podés abrir el documento en el visor del navegador con el enlace de abajo.' : 'This page could not load. Open the document in your browser using the link below.'}</p> : <div style={{ width: `${zoom * 100}%` }}>
        <Image key={page} unoptimized src={`${paper.assetBase}/pagina-${String(page).padStart(2, '0')}.webp`} width={1489} height={2105} alt={es ? `Página ${page} del paper de Ariel Eitner. El texto accesible completo está disponible en la versión web.` : `Page ${page} of Ariel Eitner's paper. Accessible full text is available in the web version.`} className='block h-auto w-full bg-white shadow-xl' onError={() => setFailed(true)} />
      </div>}
    </div>
    <div className='mt-6 flex flex-wrap items-center gap-4'>
      <a href={paper.pdfHref} download='ariel-eitner-deuda-tecnica.pdf' className='rounded-full bg-accent px-6 py-3 text-sm font-semibold text-canvas hover:brightness-110'>{es ? 'Descargar PDF' : 'Download PDF'} <span className='font-normal'>· 1 MB</span></a>
      <a href={paper.pdfHref} target='_blank' rel='noopener noreferrer' className='text-sm text-ink-muted underline underline-offset-4 hover:text-ink'>{es ? 'Abrir en el visor del navegador' : 'Open in browser viewer'} ↗</a>
    </div>
  </section>;
}
